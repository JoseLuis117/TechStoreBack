import { PrismaDatasource } from "../../domain/datasource/prisma.signature";
import { CustomerEntity } from "../../domain/entities/customer.entity";
import { DeliveryDriverEntity } from "../../domain/entities/deliveryDriver.entity";
import { DriverStatusEntity } from "../../domain/entities/driverStatus.entity";
import { OrderEntity } from "../../domain/entities/order.entity";
import { OrderDetailsEntity } from "../../domain/entities/orderDetails.entity";
import { OrderStatusEntity } from "../../domain/entities/orderStatus.entity";
import { ProductEntity } from "../../domain/entities/product.entity";
import { PrismaRepository } from "../../domain/repository/prismaRepository.signature";
import { CreateDeliveryDriver, DeliveryDriver, DeliveryDriverLoginResponse, DeliveryDriverOrders } from "../../interfaces/deliveryDriver.interface";
import { IDriverDetails } from "../../interfaces/DriverDetails.interface";
import { DeliveryDriverResponse } from "../../interfaces/DriverResponse.interface";
import { CreateOrderDetailsProps, CreateOrderProps, Order } from "../../interfaces/Orders.interface";
import { CustomerDetails } from "../../interfaces/UpdateDetails.interface";

export class PostgresqlRepositoryImpl implements PrismaRepository {
    constructor(private readonly prismaDatasource: PrismaDatasource) { }

    //------------------Customer--------------
    public async findCustomerByEmail({ email }: { email: string; }): Promise<CustomerEntity | null> {
        return await this.prismaDatasource.findCustomerByEmail({ email });
    }
    public async registerCustomer({ first_name, last_name, email, password }: { first_name: string, last_name: string, email: string, password: string }): Promise<CustomerEntity> {
        return await this.prismaDatasource.registerCustomer({ first_name, last_name, email, password })
    }
    public async findCustomerById({ id }: { id: number; }): Promise<CustomerEntity | null> {
        return await this.prismaDatasource.findCustomerById({ id });
    }

    public async updateCustomerDetails({ first_name, last_name, username, delivery_address, customer_email, tel_number, id_customer }: CustomerDetails): Promise<CustomerEntity> {
        return await this.prismaDatasource.updateCustomerDetails({ first_name, customer_email, delivery_address, id_customer, last_name, tel_number, username })
    }

    public async changePassword({ id_customer, newPassword }: { id_customer: number; newPassword: string; }): Promise<boolean> {
        return await this.prismaDatasource.changePassword({ id_customer, newPassword })
    }
    public async deleteAccount({ id_customer }: { id_customer: number; }): Promise<boolean> {
        return await this.prismaDatasource.deleteAccount({ id_customer });
    }
    //------------------Verify--------------
    public async verifyAccount({ id }: { id: number; }): Promise<CustomerEntity | null> {
        return await this.prismaDatasource.verifyAccount({ id });
    }

    //------------------Tokens--------------
    public async storeRefreshToken({ user_id, token, expiresAt }: { user_id: number, token: string, expiresAt: Date }): Promise<void> {
        return await this.prismaDatasource.storeRefreshToken({ user_id, token, expiresAt });
    }

    public async deleteStoreRefreshTokenByUserId({ user_id }: { user_id: number; }): Promise<void> {
        await this.prismaDatasource.deleteStoreRefreshTokenByUserId({ user_id });
    }

    public async existStoredRefreshTokenByUserId({ user_id }: { user_id: number; }): Promise<string | undefined> {
        return await this.prismaDatasource.existStoredRefreshTokenByUserId({ user_id });
    }

    //------------------Products--------------
    public async getAllProducts(): Promise<any[]> {
        return await this.prismaDatasource.getAllProducts();
    }
    public async findProductById({ id_product }: { id_product: number; }): Promise<ProductEntity | null> {
        return await this.prismaDatasource.findProductById({ id_product });
    }
    public async decrementProductQuantity({ id_product, quantity }: { id_product: number; quantity: number; }): Promise<void> {
        await this.prismaDatasource.decrementProductQuantity({ id_product, quantity })
    }

    //------------------Delivery drivers--------------
    public async getAllDeliveryDrivers(): Promise<DeliveryDriverResponse[]> {
        return await this.prismaDatasource.getAllDeliveryDrivers();
    }
    public async addDeliveryDriver(deliveryDriverData: CreateDeliveryDriver): Promise<DeliveryDriverEntity> {
        return await this.prismaDatasource.addDeliveryDriver(deliveryDriverData);
    }
    public async verifyIfExistDeliveryDriver({ driver_email }: { driver_email: string; }): Promise<DeliveryDriverEntity | null> {
        return await this.prismaDatasource.verifyIfExistDeliveryDriver({ driver_email });
    }
    public async findDeliveryDriverById({ id_driver }: { id_driver: number; }): Promise<DeliveryDriverEntity | null> {
        return await this.prismaDatasource.findDeliveryDriverById({ id_driver });
    }
    public async verifyDeliveryDriverAccount({ id_driver }: { id_driver: number; }): Promise<DeliveryDriverEntity | null> {
        return await this.prismaDatasource.verifyDeliveryDriverAccount({ id_driver });
    }
    public async getDeliveryDriversByStatus({ status }: { status: number; }): Promise<DeliveryDriverResponse[]> {
        return await this.prismaDatasource.getDeliveryDriversByStatus({ status })
    }
    public async changeDeliveryDriverStatus({ id_driver, driver_status_id }: { id_driver: number; driver_status_id: number; }): Promise<DeliveryDriverResponse | null> {
        return await this.prismaDatasource.changeDeliveryDriverStatus({ id_driver, driver_status_id });
    }
    public async deleteDeliveryDriver({ id_driver }: { id_driver: number; }): Promise<boolean> {
        return await this.prismaDatasource.deleteDeliveryDriver({ id_driver })
    }
    public async findDeliveryDriverByEmail({ email }: { email: string; }): Promise<DeliveryDriverLoginResponse> {
        return await this.prismaDatasource.findDeliveryDriverByEmail({ email });
    }
    public async changePasswordDriver({ id_driver, newPassword }: { id_driver: number; newPassword: string; }): Promise<boolean> {
        return await this.prismaDatasource.changePasswordDriver({ id_driver, newPassword });
    }
    public async deleteAccountDriver({ id_driver }: { id_driver: number; }): Promise<boolean> {
        return await this.prismaDatasource.deleteAccountDriver({ id_driver });
    }
    public async updateDriverDetails({ first_name, last_name, tel_number, id_driver }: IDriverDetails): Promise<DeliveryDriver> {
        return await this.prismaDatasource.updateDriverDetails({ first_name, id_driver, last_name, tel_number });
    }
    //------------------Delivery drivers status--------------
    public async getAllDeliveryDriverStatus(): Promise<DriverStatusEntity[]> {
        return await this.prismaDatasource.getAllDeliveryDriverStatus();
    }

    //------------------Orders--------------
    public async getAllOrders(): Promise<Order[]> {
        return await this.prismaDatasource.getAllOrders();
    }
    public async updateDeliveryDriverInOrder({ delivery_driver_id, id_order }: { delivery_driver_id: number; id_order: number; }): Promise<boolean> {
        return await this.prismaDatasource.updateDeliveryDriverInOrder({ delivery_driver_id, id_order })
    }
    public async createOrder({ delivery_address, total_amount, customer_id }: CreateOrderProps): Promise<OrderEntity> {
        return await this.prismaDatasource.createOrder({ customer_id, delivery_address, total_amount })
    }
    public async getOrdersByCustomerId({ customer_id }: { customer_id: number; }): Promise<Order[]> {
        return await this.prismaDatasource.getOrdersByCustomerId({ customer_id });
    }
    public async changeOrderStatus({ id_order_status, id_order }: { id_order_status: number; id_order: number; }): Promise<void> {
        await this.prismaDatasource.changeOrderStatus({ id_order_status, id_order })
    }
    public async deleteOrder({ id_order }: { id_order: number; }): Promise<boolean> {
        return await this.prismaDatasource.deleteOrder({ id_order });
    }
    public async changeEstimatedDeliveryTime({ id_order, estimated_delivery_time }: { id_order: number, estimated_delivery_time: Date }): Promise<Order | null> {
        return await this.prismaDatasource.changeEstimatedDeliveryTime({ id_order, estimated_delivery_time });
    }
    public async getOrdersByIdDriver({ id_driver }: { id_driver: number; }): Promise<DeliveryDriverOrders[]> {
        return await this.prismaDatasource.getOrdersByIdDriver({ id_driver });
    }
    //------------------Order details--------------
    public async createOrderDetails({ product_id, order_id, quantity }: CreateOrderDetailsProps): Promise<OrderDetailsEntity | null> {
        return await this.prismaDatasource.createOrderDetails({ product_id, order_id, quantity });
    }

    //------------------Order status--------------
    public async findAllOrderStatus(): Promise<OrderStatusEntity[]> {
        return await this.prismaDatasource.findAllOrderStatus();
    }
}