import { hash, compare } from "bcrypt";
import { CustomerUseCases } from "./customerUseCases";
import { PrismaRepository } from '../../repository/prismaRepository.signature';
import { CustomerEntity } from "../../entities/customer.entity";
import { JwtService } from "../../../infraestructure/services/jwt.service";
import { CustomerReturnData, LoginCustomerResponse } from "../../../interfaces/Customer.interface";
import { CustomerDetails } from "../../../interfaces/UpdateDetails.interface";
import { OrderEntity } from "../../entities/order.entity";
import { CreateOrderDetailsProps, CreateOrderProps } from "../../../interfaces/Orders.interface";
import { OrderDetails } from "@prisma/client";
export class CustomerUseCasesImpl implements CustomerUseCases {

    constructor(private prismaRepository: PrismaRepository) { }

    private jwtService: JwtService = new JwtService();

    public async verifyIfUserExist({ email }: { email: string; }): Promise<CustomerEntity | null> {
        const customer = await this.prismaRepository.findCustomerByEmail({ email });
        if (customer && customer.verify_get) {
            const error = new Error();
            error.name = "User exist";
            throw error;
        }
        return customer ? customer : null;
    }

    public async registerCustomer({ first_name, last_name, email, password }: { first_name: string, last_name: string, email: string, password: string }): Promise<CustomerEntity> {
        const storePassowrd = await hash(password, 10);
        return await this.prismaRepository.registerCustomer({ email, password: storePassowrd, first_name, last_name });
    }

    public async LoginCustomer({ email, password }: { email: string; password: string; }): Promise<LoginCustomerResponse | string> {
        const customer = await this.prismaRepository.findCustomerByEmail({ email });

        if (!customer) return "Email is not registered";
        if (!customer.verify_get) return "Account is not verified";

        const passwordIsCorrect = await compare(password, customer.customer_password);

        if (!passwordIsCorrect) return "Incorrect password";

        const exp = Math.floor(Date.now() / 1000) + (60 * 60)

        const accessTokenPayload = {
            id: customer.id_customer,
            email: customer.customer_email,
            role: 'Customer',
            exp
        };

        const accessToken = this.jwtService.generateAccesToken({ user_data: accessTokenPayload });
        const refreshToken = this.jwtService.generateRefreshToken({ user_id: customer.id_customer, role_id: customer.role_id });

        await this.prismaRepository.deleteStoreRefreshTokenByUserId({ user_id: customer.id_customer });
        await this.prismaRepository.storeRefreshToken({ user_id: customer.id_customer, token: refreshToken, expiresAt: new Date(exp * 1000) })

        return {
            customer: {
                created_at: customer.created_at,
                customer_email: customer.customer_email,
                delivery_address: customer.delivery_address,
                first_name: customer.first_name,
                id_customer: customer.id_customer,
                last_name: customer.last_name,
                role_id: customer.role_id,
                tel_number: customer.tel_number,
                updated_at: customer.updated_at,
            },
            tokens: {
                accessToken,
                refreshToken,
            }
        };
    }
    public async updateCustomerDetails({ customer_email, delivery_address, first_name, id_customer, last_name, tel_number, username }: CustomerDetails): Promise<CustomerReturnData> {
        const customer = await this.prismaRepository.updateCustomerDetails({ customer_email, delivery_address, first_name, id_customer, last_name, tel_number, username })
        return {
            created_at: customer.created_at,
            customer_email: customer.customer_email,
            delivery_address: customer.delivery_address,
            first_name: customer.first_name,
            id_customer: customer.id_customer,
            last_name: customer.last_name,
            role_id: customer.role_id,
            tel_number: customer.tel_number,
            updated_at: customer.updated_at,
        }
    }
    public async createOrder({ createOrderProps, createOrderDetailProps }: { createOrderProps: CreateOrderProps, createOrderDetailProps: OrderDetails[] }): Promise<number | null> {
        const order = await this.prismaRepository.createOrder(createOrderProps);

        const orderDetailsPromise = createOrderDetailProps.map(async ({ product_id, quantity }) => {
            await this.prismaRepository.createOrderDetails({ order_id: order.id_order_get, product_id, quantity })
            await this.prismaRepository.decrementProductQuantity({ id_product: product_id, quantity })
        })
        await Promise.all(orderDetailsPromise);

        if (order && orderDetailsPromise) {
            return order.id_order_get;
        }
        return null;
    }
    public async deleteOrder({ id_order }: { id_order: number; }): Promise<boolean> {
        return await this.prismaRepository.deleteOrder({ id_order });
    }
    public async changePassword({ id_customer, newPassword }: { id_customer: number; newPassword: string; }): Promise<boolean> {
        newPassword = await hash(newPassword, 10);
        return await this.prismaRepository.changePassword({ id_customer, newPassword });
    }
    public async deleteAccount({ id_customer }: { id_customer: number; }): Promise<boolean> {
        console.log("Delete account")
        console.log(id_customer);
        return await this.prismaRepository.deleteAccount({ id_customer });
    }
}