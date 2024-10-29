import { Order } from "./Orders.interface";

export interface CreateDeliveryDriver {
    driver_email: string,
    driver_password: string,
    first_name: string,
    last_name: string,
    tel_number: string
}


export interface DeliveryDriver {
    id_driver: number;
    first_name: string | null;
    last_name: string | null;
    driver_email: string;
    tel_number: string | null;
    driverStatus: DriverStatus;
    driver_password:string;
    role: Roles;
}

export interface DriverStatus {
    id_driver_status: number;
    name: string;
}

export interface Roles {
    id_role: number,
    name: string
}

export type DeliveryDriverLoginResponse = DeliveryDriver | null; 



export interface DeliveryDriverOrders {
    id_order: number;
    delivery_address: string;
    orderStatus: {
        name: string;
    };
    estimated_delivery_time: Date | null;
    tracking_code: string | null;
    customer: Customer;
    orderDetails: OrderDetail[];
}
export interface Customer {
    first_name: string | null;
    last_name: string | null;
    tel_number: string | null;
}

export interface OrderDetail {
    quantity: number;
    product: Product;
}

export interface Product {
    prod_name: string;
    prod_url_images: string[]
}