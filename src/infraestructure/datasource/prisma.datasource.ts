import { PrismaClient } from "@prisma/client";
import { PrismaDatasource } from "../../domain/datasource/prisma.signature";
import { CustomerEntity } from "../../domain/entities/customer.entity";
import { ProductEntity } from "../../domain/entities/product.entity";
import { CustomerDetails } from "../../interfaces/UpdateDetails.interface";
import { DeliveryDriverEntity } from "../../domain/entities/deliveryDriver.entity";
import { DeliveryDriverResponse } from "../../interfaces/DriverResponse.interface";
import { CreateDeliveryDriver, DeliveryDriver, DeliveryDriverLoginResponse, DeliveryDriverOrders } from "../../interfaces/deliveryDriver.interface";
import { CreateOrderDetailsProps, CreateOrderProps, Order } from "../../interfaces/Orders.interface";
import { OrderEntity } from "../../domain/entities/order.entity";
import { OrderDetailsEntity } from "../../domain/entities/orderDetails.entity";
import { DriverStatusEntity } from "../../domain/entities/driverStatus.entity";
import { OrderStatusEntity } from "../../domain/entities/orderStatus.entity";
import { IDriverDetails } from "../../interfaces/DriverDetails.interface";
export class PrismaDatasourceImpl extends PrismaDatasource {


    private prisma = new PrismaClient();
    //------------------Customer--------------
    public async registerCustomer({ first_name, last_name, email, password }: { first_name: string, last_name: string, email: string, password: string }): Promise<CustomerEntity> {

        const customer = await this.prisma.customer.create({
            data: {
                customer_email: email,
                customer_password: password,
                verify: false,
                user_status_id: 1,
                first_name,
                last_name,
                role_id: 3,
            }
        })
        return new CustomerEntity(customer);
    }
    public async findCustomerByEmail({ email }: { email: string; }): Promise<CustomerEntity | null> {
        const customer = await this.prisma.customer.findFirst({
            where: {
                customer_email: email
            }
        })
        if (customer) {
            return new CustomerEntity(customer);
        }
        return null;
    }
    public async findCustomerById({ id }: { id: number; }): Promise<CustomerEntity | null> {
        const customer = await this.prisma.customer.findFirst({
            where: {
                id_customer: id
            }
        })
        return customer ? new CustomerEntity(customer) : null;
    }

    public async updateCustomerDetails({ first_name, last_name, delivery_address, customer_email, tel_number, id_customer }: CustomerDetails): Promise<CustomerEntity> {
        const updateDetails = await this.prisma.customer.update({
            where: {
                id_customer
            },
            data: {
                first_name,
                last_name,
                delivery_address,
                customer_email,
                tel_number
            }
        })
        return new CustomerEntity(updateDetails);
    }
    public async changePassword({ id_customer, newPassword }: { id_customer: number, newPassword: string }): Promise<boolean> {
        const updatedPassword = await this.prisma.customer.update({
            where: {
                id_customer
            },
            data: {
                customer_password: newPassword
            }
        })
        return updatedPassword ? true : false;
    }
    public async deleteAccount({ id_customer }: { id_customer: number; }): Promise<boolean> {
        const customerDeleted = await this.prisma.customer.delete({
            where: {
                id_customer
            }
        })
        return customerDeleted ? true : false;
    }
    //---------------------------------------------------------------------------------//
    public async verifyAccount({ id }: { id: number; }): Promise<CustomerEntity> {
        const customer = await this.prisma.customer.update({
            where: {
                id_customer: id
            },
            data: {
                verify: true
            }
        })
        return new CustomerEntity(customer);
    }


    //------------------Tokens--------------
    public async storeRefreshToken({ user_id, token, expiresAt }: { user_id: number, token: string, expiresAt: Date }): Promise<void> {

        const customer = await this.findCustomerById({ id: user_id });
        if (!customer) {
            await this.prisma.refreshToken.create({
                data: {
                    token,
                    expiresAt,
                    driver_id:user_id
                }
            })
        } else {
            await this.prisma.refreshToken.create({
                data: {
                    token,
                    expiresAt,
                    customerId: user_id
                }
            })
        }

    }

    public async deleteStoreRefreshTokenByUserId({ user_id }: { user_id: number; }): Promise<void> {
        const tokenId = await this.prisma.refreshToken.findFirst({
            where: {
                OR: [
                    {
                        customerId: user_id
                    },
                    {
                        driver_id: user_id
                    }
                ]
            }
        })
        if (tokenId) {
            await this.prisma.refreshToken.delete({
                where: {
                    id: tokenId.id
                }
            })
        }
    }
    public async existStoredRefreshTokenByUserId({ user_id }: { user_id: number; }): Promise<string | undefined> {
        const token = await this.prisma.refreshToken.findFirst({
            where: {
                OR: [
                    {
                        customerId: user_id
                    },
                    {
                        driver_id: user_id
                    }
                ]
            }
        })
        return token?.token;
    }

    //------------------Products--------------
    public async getAllProducts(): Promise<any[]> {
        return await this.prisma.product.findMany({
            include: {
                productStatus: {
                    select: {
                        name: true
                    }
                }
            }
        });
    }
    public async findProductById({ id_product }: { id_product: number; }): Promise<ProductEntity | null> {
        const product = await this.prisma.product.findFirst({
            where: {
                id_product
            }
        })

        return product ? new ProductEntity(product) : null;
    }
    public async decrementProductQuantity({ id_product, quantity }: { id_product: number; quantity: number; }): Promise<void> {
        const updated = await this.prisma.product.update({
            where: {
                id_product
            },
            data: {
                prod_quantity: {
                    decrement: quantity
                }
            }
        })
    }

    //------------------Delivery drivers--------------
    public async getAllDeliveryDrivers(): Promise<DeliveryDriverResponse[]> {
        const deliveryDrivers: DeliveryDriverResponse[] = await this.prisma.deliveryDriver.findMany({
            include: {
                driverStatus: {
                    select: {
                        name: true
                    }
                }
            }
        });
        return deliveryDrivers;
    }

    public async getDeliveryDriversByStatus({ status }: { status: number; }): Promise<DeliveryDriverResponse[]> {
        const deliveryDrivers: DeliveryDriverResponse[] = await this.prisma.deliveryDriver.findMany({
            where: {
                driver_status_id: status
            },
            include: {
                driverStatus: {
                    select: {
                        name: true
                    }
                }
            }
        })
        return deliveryDrivers;
    }
    public async addDeliveryDriver(deliveryDriverData: CreateDeliveryDriver): Promise<DeliveryDriverEntity> {
        const deliveryDriver = await this.prisma.deliveryDriver.create({
            data: {
                ...deliveryDriverData,
                driver_status_id: 3,
                role_id: 2
            }
        })
        return new DeliveryDriverEntity(deliveryDriver);
    }

    public async verifyIfExistDeliveryDriver({ driver_email }: { driver_email: string; }): Promise<DeliveryDriverEntity | null> {
        const deliveryDriver = await this.prisma.deliveryDriver.findFirst({
            where: {
                driver_email: driver_email
            }
        })
        if (deliveryDriver && deliveryDriver.driver_status_id === 1) {
            const error = new Error();
            error.name = "User exist";
            throw error;
        }
        return deliveryDriver ? new DeliveryDriverEntity(deliveryDriver) : null;
    }
    public async findDeliveryDriverById({ id_driver }: { id_driver: number; }): Promise<DeliveryDriverEntity | null> {
        const deliveryDriver = await this.prisma.deliveryDriver.findUnique({
            where: {
                id_driver
            }
        })
        return deliveryDriver ? new DeliveryDriverEntity(deliveryDriver) : null;
    }

    public async verifyDeliveryDriverAccount({ id_driver }: { id_driver: number; }): Promise<DeliveryDriverEntity | null> {
        const driver = await this.prisma.deliveryDriver.update({
            where: {
                id_driver
            },
            data: {
                driver_status_id: 1
            }
        })
        return new DeliveryDriverEntity(driver);
    }
    public async deleteDeliveryDriver({ id_driver }: { id_driver: number; }): Promise<boolean> {
        const deliveryDriver = await this.prisma.deliveryDriver.delete({
            where: {
                id_driver
            }
        })
        return deliveryDriver ? true : false;
    }
    public async findDeliveryDriverByEmail({ email }: { email: string; }): Promise<DeliveryDriverLoginResponse> {
        const deliveryDriver = await this.prisma.deliveryDriver.findFirst({
            where: {
                driver_email: email
            },
            select: {
                driverStatus: true,
                role: true,
                driver_email: true,
                first_name: true,
                id_driver: true,
                last_name: true,
                tel_number: true,
                driver_password: true
            }
        })
        return deliveryDriver;
    }
    public async changePasswordDriver({ id_driver, newPassword }: { id_driver: number; newPassword: string; }): Promise<boolean> {
        const driver = await this.prisma.deliveryDriver.update({
            where: {
                id_driver
            },
            data: {
                driver_password: newPassword
            }
        })
        return driver ? true : false;
    }
    public async deleteAccountDriver({ id_driver }: { id_driver: number; }): Promise<boolean> {
        const driver = await this.prisma.deliveryDriver.delete({
            where: {
                id_driver
            }
        })
        return driver ? true : false;
    }
    public async updateDriverDetails({ first_name, last_name, tel_number, id_driver }: IDriverDetails): Promise<DeliveryDriver> {
        const updateDetails = await this.prisma.deliveryDriver.update({
            where: {
                id_driver
            },
            data: {
                first_name,
                last_name,
                tel_number
            },
            select:{
                driverStatus: true,
                role: true,
                driver_email: true,
                first_name: true,
                id_driver: true,
                last_name: true,
                tel_number: true,
                driver_password: true
            }
        })
        return updateDetails;
    }
    //------------------Delivery drivers status--------------
    public async getAllDeliveryDriverStatus(): Promise<DriverStatusEntity[]> {
        const driverStatus = await this.prisma.driverStatus.findMany();

        return driverStatus.map(status => new DriverStatusEntity(status));
    }
    public async changeDeliveryDriverStatus({ id_driver, driver_status_id }: { id_driver: number; driver_status_id: number; }): Promise<DeliveryDriverResponse | null> {
        const deliveryDriver = await this.prisma.deliveryDriver.update({
            where: {
                id_driver
            },
            data: {
                driver_status_id
            },
            include: {
                driverStatus: {
                    select: {
                        name: true
                    }
                }
            }
        })
        return deliveryDriver ? deliveryDriver : null;
    }

    //------------------Orders--------------
    public async getAllOrders(): Promise<Order[]> {
        return await this.prisma.order.findMany({
            select: {
                id_order: true,
                delivery_address: true,
                total_amount: true,
                orderStatus: {
                    select: {
                        name: true
                    }
                },
                estimated_delivery_time: true,
                tracking_code: true,
                customer: {
                    select: {
                        id_customer: true,
                        first_name: true,
                        last_name: true,
                        customer_email: true,
                        delivery_address: true,
                        tel_number: true
                    }
                },
                orderDetails: {
                    select: {
                        product_id: true,
                        quantity: true,
                        product: {
                            select: {
                                prod_code: true,
                                prod_name: true,
                                prod_price: true,
                                prod_url_images: true
                            }
                        }
                    }
                },
                deliveryDriver: {
                    select: {
                        first_name: true,
                        last_name: true,
                        driver_email: true,
                        tel_number: true,
                        id_driver: true
                    }
                }
            }
        })
    }
    public async updateDeliveryDriverInOrder({ delivery_driver_id, id_order }: { delivery_driver_id: number, id_order: number }): Promise<boolean> {
        const driverUpdated = await this.prisma.order.update({
            where: {
                id_order
            },
            data: {
                delivery_driver_id
            }
        })
        return driverUpdated ? true : false;
    }
    public async createOrder({ delivery_address, total_amount, customer_id }: CreateOrderProps): Promise<OrderEntity> {
        const newOrder = await this.prisma.order.create({
            data: {
                delivery_address,
                total_amount,
                customer_id,
                order_status_id: 1,
                tracking_code: Math.floor(1000 + Math.random() * 9000).toString()
            }
        })
        return new OrderEntity(newOrder);
    }
    public async getOrdersByCustomerId({ customer_id }: { customer_id: number; }): Promise<Order[]> {
        return await this.prisma.order.findMany({
            where: {
                customer_id: customer_id
            },
            select: {
                id_order: true,
                delivery_address: true,
                total_amount: true,
                created_at: true,
                orderStatus: {
                    select: {
                        name: true
                    }
                },
                estimated_delivery_time: true,
                tracking_code: true,
                customer: {
                    select: {
                        id_customer: true,
                        first_name: true,
                        last_name: true,
                        customer_email: true,
                        delivery_address: true,
                        tel_number: true
                    }
                },
                orderDetails: {
                    select: {
                        product_id: true,
                        quantity: true,
                        product: {
                            select: {
                                prod_code: true,
                                prod_name: true,
                                prod_price: true,
                                prod_url_images: true
                            }
                        }
                    }
                },
                deliveryDriver: {
                    select: {
                        first_name: true,
                        last_name: true,
                        driver_email: true,
                        tel_number: true,
                        id_driver: true
                    }
                }
            }
        })
    }
    public async changeOrderStatus({ id_order_status, id_order }: { id_order_status: number, id_order: number }): Promise<void> {
        await this.prisma.order.update({
            where: {
                id_order
            },
            data: {
                order_status_id: id_order_status
            }
        })
    }
    public async deleteOrder({ id_order }: { id_order: number; }): Promise<boolean> {
        const orderDeleted = await this.prisma.order.delete({
            where: {
                id_order
            }
        })
        return orderDeleted ? true : false;
    }
    public async changeEstimatedDeliveryTime({ id_order, estimated_delivery_time }: { id_order: number; estimated_delivery_time: Date; }): Promise<Order | null> {
        const orderUpdated: Order = await this.prisma.order.update({
            where: {
                id_order
            },
            data: {
                estimated_delivery_time
            },
            select: {
                id_order: true,
                delivery_address: true,
                total_amount: true,
                orderStatus: {
                    select: {
                        name: true
                    }
                },
                estimated_delivery_time: true,
                tracking_code: true,
                customer: {
                    select: {
                        id_customer: true,
                        first_name: true,
                        last_name: true,
                        customer_email: true,
                        delivery_address: true,
                        tel_number: true
                    }
                },
                orderDetails: {
                    select: {
                        product_id: true,
                        quantity: true,
                        product: {
                            select: {
                                prod_code: true,
                                prod_name: true,
                                prod_price: true,
                                prod_url_images: true
                            }
                        }
                    }
                },
                deliveryDriver: {
                    select: {
                        first_name: true,
                        last_name: true,
                        driver_email: true,
                        tel_number: true,
                        id_driver: true
                    }
                }
            }
        })
        return orderUpdated ? orderUpdated : null;
    }
    public async getOrdersByIdDriver({ id_driver }: { id_driver: number; }): Promise<DeliveryDriverOrders[]> {
        const orders = await this.prisma.deliveryDriver.findFirst({
            where: {
                id_driver
            },
            select: {
                orders: {
                    select: {
                        id_order: true,
                        delivery_address: true,
                        orderStatus: {
                            select: {
                                name: true
                            }
                        },
                        estimated_delivery_time: true,
                        tracking_code: true,
                        customer: {
                            select: {
                                first_name: true,
                                last_name: true,
                                tel_number: true
                            }
                        },
                        orderDetails: {
                            select: {
                                quantity: true,
                                product: {
                                    select: {
                                        prod_name: true,
                                        prod_url_images: true
                                    }
                                }
                            }
                        },
                    }
                }
            }
        })
        if (orders) {
            return orders.orders.map(order => order);
        }
        return [];
    }

    //Order status
    public async findAllOrderStatus(): Promise<OrderStatusEntity[]> {
        const allStatus = await this.prisma.orderStatus.findMany();
        return allStatus.map(status => new OrderStatusEntity(status));
    }

    //------------------Order details--------------
    public async createOrderDetails({ product_id, order_id, quantity }: CreateOrderDetailsProps): Promise<OrderDetailsEntity | null> {
        const orderDetail = await this.prisma.orderDetails.create({
            data: {
                quantity,
                product_id,
                order_id
            }
        })
        return orderDetail ? new OrderDetailsEntity(orderDetail) : null;
    }
}