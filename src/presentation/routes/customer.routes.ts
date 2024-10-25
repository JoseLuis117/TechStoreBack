import { Router } from "express";
import { CustomerController } from "../controllers/CustomerController";
import { CustomerUseCasesImpl } from "../../domain/useCases/customer/customerUseCasesImpl";
import { CustomerServiceImpl } from "../../domain/services/customer/customerServiceImpl";
import { PrismaDatasourceImpl } from "../../infraestructure/datasource/prisma.datasource";
import { PostgresqlRepositoryImpl } from "../../infraestructure/repository/prismRepositoryImpl";
import { CustomerLoginValidation, CustomerRegisterValidation, deleteCustomerValidation, updateCustomerPasswordValidation } from "../middleware/validation/CustomerValidation";
import { validateTokenCustomer } from "../middleware/validateTokenCustomer";
import Stripe from "stripe";
import { deleteOrderValidate } from "../middleware/validation/DeliveryDriverValidation";
const prismaRepository = new PostgresqlRepositoryImpl(new PrismaDatasourceImpl());
const customerService = new CustomerServiceImpl(prismaRepository);
const customerUseCases = new CustomerUseCasesImpl(prismaRepository);

const userController = new CustomerController(customerUseCases, customerService, prismaRepository);

export class CustomerRoutes {
    constructor() { }
    static createCustomerRoutes(): Router {

        const routes = Router();
        routes.post('/api/auth/register', CustomerRegisterValidation, userController.register);
        routes.get('/api/auth/verify-account', userController.verifyAccount)
        routes.post('/api/auth/login', CustomerLoginValidation, userController.login)

        routes.put('/api/customer', validateTokenCustomer, userController.updateCustomerDetails)
        routes.post('/api/createPaymentIntent', validateTokenCustomer, userController.createPaymentIntent);

        routes.get('/api/customer/orders', validateTokenCustomer, userController.getOrdersByCustomerId);
        routes.post('/api/customer/order', validateTokenCustomer, userController.createOrder);

        routes.delete('/api/customer/order', deleteOrderValidate, validateTokenCustomer, userController.deleteOrder);
        routes.patch('/api/customer', updateCustomerPasswordValidation, validateTokenCustomer, userController.changePassword);
        routes.delete('/api/customer', deleteCustomerValidation, validateTokenCustomer, userController.deleteAccount);

        return routes;
    }
}