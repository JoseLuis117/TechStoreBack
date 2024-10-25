import { CustomerReturnData, LoginCustomerResponse } from "../../../interfaces/Customer.interface";
import { CreateOrderDetailsProps, CreateOrderProps, OrderDetails } from "../../../interfaces/Orders.interface";
import { CustomerDetails } from "../../../interfaces/UpdateDetails.interface";
import { CustomerEntity } from "../../entities/customer.entity";
import { OrderEntity } from "../../entities/order.entity";

export abstract class CustomerUseCases {
    public abstract registerCustomer({ first_name, last_name, email, password }: { first_name: string, last_name: string, email: string, password: string }): Promise<CustomerEntity>;
    public abstract verifyIfUserExist({ email }: { email: string }): Promise<CustomerEntity | null>
    public abstract LoginCustomer({ email, password }: { email: string, password: string }): Promise<LoginCustomerResponse | string>
    public abstract updateCustomerDetails({ customer_email, delivery_address, first_name, id_customer, last_name, tel_number, username }: CustomerDetails): Promise<CustomerReturnData>
    public abstract createOrder({ createOrderProps, createOrderDetailProps }: { createOrderProps: CreateOrderProps, createOrderDetailProps: OrderDetails[] }): Promise<number | null>
    public abstract deleteOrder({ id_order }: { id_order: number }): Promise<boolean>
    public abstract changePassword({ id_customer, newPassword }: { id_customer: number, newPassword: string }): Promise<boolean>
    public abstract deleteAccount({ id_customer }: { id_customer: number }): Promise<boolean>
}