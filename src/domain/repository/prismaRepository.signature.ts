import { CreateDeliveryDriver, DeliveryDriverLoginResponse, DeliveryDriverOrders } from "../../interfaces/deliveryDriver.interface";
import { IDriverDetails } from "../../interfaces/DriverDetails.interface";
import { DeliveryDriverResponse } from "../../interfaces/DriverResponse.interface";
import { CreateOrderDetailsProps, CreateOrderProps, DeliveryDriver, Order } from "../../interfaces/Orders.interface";
import { DeliveryDriver as DeliveryDriverDetails } from "../../interfaces/deliveryDriver.interface";
import { CustomerDetails } from "../../interfaces/UpdateDetails.interface";
import { CustomerEntity } from "../entities/customer.entity";
import { DeliveryDriverEntity } from "../entities/deliveryDriver.entity";
import { DriverStatusEntity } from "../entities/driverStatus.entity";
import { OrderEntity } from "../entities/order.entity";
import { OrderDetailsEntity } from "../entities/orderDetails.entity";
import { OrderStatusEntity } from "../entities/orderStatus.entity";
import { ProductEntity } from "../entities/product.entity";

export abstract class PrismaRepository {
    //Customers
    public abstract registerCustomer({ first_name, last_name, email, password }: { first_name: string, last_name: string, email: string, password: string }): Promise<CustomerEntity>;
    public abstract findCustomerByEmail({ email }: { email: string }): Promise<CustomerEntity | null>
    public abstract findCustomerById({ id }: { id: number }): Promise<CustomerEntity | null>
    public abstract verifyAccount({ id }: { id: number }): Promise<CustomerEntity | null>
    public abstract updateCustomerDetails({ first_name, last_name, username, delivery_address, customer_email, tel_number, id_customer }: CustomerDetails): Promise<CustomerEntity>;
    public abstract changePassword({ id_customer, newPassword }: { id_customer: number, newPassword:string }): Promise<boolean>
    public abstract deleteAccount({ id_customer }: { id_customer: number }): Promise<boolean>

    //Tokens
    public abstract storeRefreshToken({ user_id, token, expiresAt }: { user_id: number, token: string, expiresAt: Date }): Promise<void>
    public abstract deleteStoreRefreshTokenByUserId({ user_id }: { user_id: number }): Promise<void>
    public abstract existStoredRefreshTokenByUserId({ user_id }: { user_id: number }): Promise<string | undefined>

    //Products
    public abstract getAllProducts(): Promise<any[]>
    public abstract decrementProductQuantity({id_product, quantity}:{id_product:number,quantity:number}):Promise<void>

    //DeliveryDrivers
    public abstract getAllDeliveryDrivers(): Promise<DeliveryDriverResponse[]>
    public abstract addDeliveryDriver(deliveryDriverData: CreateDeliveryDriver): Promise<DeliveryDriverEntity>;
    public abstract verifyIfExistDeliveryDriver({ driver_email }: { driver_email: string }): Promise<DeliveryDriverEntity | null>;
    public abstract findDeliveryDriverById({ id_driver }: { id_driver: number }): Promise<DeliveryDriverEntity | null>
    public abstract verifyDeliveryDriverAccount({ id_driver }: { id_driver: number }): Promise<DeliveryDriverEntity | null>
    public abstract getDeliveryDriversByStatus({ status }: { status: number }): Promise<DeliveryDriverResponse[]>;
    public abstract changeDeliveryDriverStatus({ id_driver, driver_status_id }: { id_driver: number; driver_status_id: number; }): Promise<DeliveryDriverResponse | null>
    public abstract deleteDeliveryDriver({ id_driver }: { id_driver: number }): Promise<boolean>;
    public abstract findDeliveryDriverByEmail({ email }: { email: string }): Promise<DeliveryDriverLoginResponse>;
    public abstract changePasswordDriver({ id_driver, newPassword }: { id_driver: number, newPassword: string }): Promise<boolean>
    public abstract deleteAccountDriver({ id_driver }: { id_driver: number }): Promise<boolean>
    public abstract updateDriverDetails({ first_name, last_name, tel_number, id_driver }: IDriverDetails): Promise<DeliveryDriverDetails>;

    //DeliveryDrivers status
    public abstract getAllDeliveryDriverStatus():Promise<DriverStatusEntity[]>

    //Orders
    public abstract getAllOrders(): Promise<Order[]>;
    public abstract updateDeliveryDriverInOrder({ delivery_driver_id, id_order }: { delivery_driver_id: number, id_order: number }): Promise<boolean>
    public abstract findProductById({ id_product }: { id_product: number }): Promise<ProductEntity | null>
    public abstract createOrder({ delivery_address, total_amount, customer_id }: CreateOrderProps): Promise<OrderEntity>
    public abstract getOrdersByCustomerId({ customer_id }: { customer_id: number }): Promise<Order[]>
    public abstract changeOrderStatus({ id_order_status, id_order }: { id_order_status: number, id_order: number }): Promise<void>
    public abstract deleteOrder({ id_order }: { id_order: number }): Promise<boolean>
    public abstract changeEstimatedDeliveryTime({ id_order, estimated_delivery_time }: { id_order: number, estimated_delivery_time: Date }): Promise<Order | null>
    public abstract getOrdersByIdDriver({ id_driver }: { id_driver: number }): Promise<DeliveryDriverOrders[]>

    //Orders status
    public abstract findAllOrderStatus():Promise<OrderStatusEntity[]>

    //Order details
    public abstract createOrderDetails({ order_id, product_id, quantity }: CreateOrderDetailsProps): Promise<OrderDetailsEntity | null>

}