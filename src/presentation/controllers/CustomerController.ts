import { NextFunction, Request, Response } from "express";

import { CustomerUseCases } from "../../domain/useCases/customer/customerUseCases";
import { CustomerService } from "../../domain/services/customer/customerService";
import { PrismaRepository } from "../../domain/repository/prismaRepository.signature";
import { JwtService } from "../../infraestructure/services/jwt.service";
import Stripe from "stripe";
import { ProductsInterface } from "../../interfaces/Products.interface";
import { ProductEntity } from "../../domain/entities/product.entity";
import { CreateOrderProps, OrderDetails } from "../../interfaces/Orders.interface";
import { StripeService } from "../../infraestructure/services/stripe/stripe.service";

export class CustomerController {
    constructor(
        private customerUseCases: CustomerUseCases,
        private customerService: CustomerService,
        private prismaRepository: PrismaRepository,
    ) {
    }
    private jwtService: JwtService = new JwtService();
    private stripeService: StripeService = new StripeService();
    register = async (req: Request, res: Response, next: NextFunction) => {

        try {
            const customerExist = await this.customerUseCases.verifyIfUserExist({ email: req.body.email });

            if (!customerExist) {
                const newCustomer = await this.customerUseCases.registerCustomer(req.body);
                const { email, first_name, last_name } = req.body;
                await this.customerService.sendEmailVerification({ email, id: newCustomer.id_customer, first_name, last_name });
                res.status(200).json({ status: 200, message: "We have sent you a verification email" })
                return;
            }
            await this.customerService.sendEmailVerification({
                email: customerExist.customer_email!,
                id: customerExist.id_customer!,
                first_name: customerExist.first_name!,
                last_name: customerExist.last_name!
            });
            res.status(200).json({ status: 200, message: "We have resent you a verification email" })
        } catch (error) {
            next(error);
        }
    }
    verifyAccount = async (req: Request, res: Response, next: NextFunction) => {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            res.status(401).json({ message: 'No authorization header provided' });
            return;
        }
        const token = authHeader.replace('Bearer ', '');
        try {
            const verify = await this.customerService.verifyAccount({ token });
            console.log("Token",token)
            console.log(verify);
            res.status(200).json({ message: "Account verified" });
        } catch (err) {
            next(err)
        }
    }
    login = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const customerResponse = await this.customerUseCases.LoginCustomer({ email: req.body.email, password: req.body.password })
            if (typeof customerResponse === "string") {
                res.status(400).json({ status: 400, message: customerResponse })
                return;
            }
            res.clearCookie('refreshToken');
            res.cookie('refreshToken', customerResponse?.tokens.refreshToken, {
                httpOnly: true, // Previene el acceso al token desde JavaScript
                secure: process.env.NODE_ENV === 'production', // Solo usa cookies seguras en producción
                maxAge: 7 * 60 * 60 * 1000,
            });
            const { customer, tokens } = customerResponse!;
            const { accessToken } = tokens;
            
            res.status(200).json({ customer, accessToken, message: "Success login", status: 200 });
        } catch (err) {
            next(err);
        }
    }

    updateCustomerDetails = async (req: Request, res: Response, next: NextFunction) => {
        const refreshToken = req.cookies.refreshToken;
        const payload = this.jwtService.decodeToken({ token: refreshToken });
        try {
            const customer = await this.customerUseCases.updateCustomerDetails({ ...req.body, id_customer: payload?.user_id })
            if (!customer) {
                res.status(400).json({ status: 400, message: "Customer no updated" });
            }
            res.status(200).json({ customer: customer, status: 200, message: "User updated" });
        } catch (error) {
            next(error);
        }
    }
    createPaymentIntent = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const products: ProductsInterface[] = req.body.products;
            const delivery_address = req.body.delivery_address;
            const id_customer = req.body.id_customer;

            if (!products || products.length === 0) {
                res.status(400).json({ message: 'No products found in request.' });
                return;
            }
            if (!delivery_address && !id_customer) {
                res.status(400).json({ message: 'No delivery address or id customer.' });
                return;
            }
            const total_amount = await this.stripeService.getTotalAmount({ products });
            const { client_secret } = await this.stripeService.createPaymentIntent({ total_amount, id_customer, delivery_address })

            // Responder con el PaymentIntent
            res.status(200).json({
                message: 'Payment intent created successfully',
                clientSecret: client_secret,
            });
        } catch (error) {
            next(error);
        }
    }
    createOrder = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { payment_intent } = req.body;

            const products: ProductsInterface[] = req.body.products;

            const paymentIntent = await this.stripeService.getPaymentIntent({ payment_intent })

            const { id_customer, delivery_address } = paymentIntent.metadata
            const { amount } = paymentIntent;

            const createOrderProps: CreateOrderProps = {
                customer_id: Number(id_customer),
                delivery_address,
                total_amount: amount / 100
            }
            const createOrderDetailProps: OrderDetails[] = [];
            products.forEach(async ({ id_product, totalInCart }) => {
                createOrderDetailProps.push({ product_id: id_product, quantity: totalInCart })
            })
            const order_id = await this.customerUseCases.createOrder({ createOrderProps, createOrderDetailProps })
            if (order_id) {
                await this.stripeService.updatePaymentIntent({ order_id, payment_intent });
                res.status(200).json({ status: 200, message: "Order create" })
                return
            }
            res.status(400).json({ status: 400, message: "Error" })
            return
        } catch (error) {
            next(error);
        }
    }
    getOrdersByCustomerId = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const refreshToken = req.cookies.refreshToken;
            const payload = this.jwtService.decodeToken({ token: refreshToken });
            if (!payload) {
                res.status(400).json({ status: 400, message: "Error in token" });
                return;
            }
            const orders = await this.prismaRepository.getOrdersByCustomerId({ customer_id: payload?.user_id })
            if (!orders) {
                res.status(400).json({ status: 400, message: "No orders" });
                return
            }
            res.status(200).json(orders);
        } catch (error) {
            next(error);
        }
    }
    deleteOrder = async (req: Request, res: Response, next: NextFunction) => {
        console.log(req.body);
        try {
            const orderDeleted = await this.customerUseCases.deleteOrder({ id_order: req.body.id_order });
            orderDeleted ? res.status(200).json({ status: 200, message: "Order deleted" }) : res.status(400).json({ status: 400, message: "Error deleting the order" })
        } catch (error) {
            next(error);
        }
    }
    changePassword = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id_customer, newPassword } = req.body;
            const updatePassword = await this.customerUseCases.changePassword({ id_customer, newPassword })
            updatePassword ?
                res.status(200).json({ status: 200, message: "Updated password" })
                : res.status(400).json({ status: 400, message: "Error updating password" });
        } catch (error) {
            next(error)
        }
    }
    deleteAccount = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id_customer } = req.body;
            const accountDeleted = await this.customerUseCases.deleteAccount({id_customer});
            accountDeleted?res.status(200).json({status:200,message:"Account deleted"}):res.status(400).json({status:400,message:"Error deleting account"})
        } catch (error) {
            next(error);
        }
    }

}