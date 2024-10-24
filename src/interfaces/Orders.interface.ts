export interface Order {
    id_order: number;
    delivery_address: string;
    total_amount: number;
    orderStatus: {
        name: string;
    };
    estimated_delivery_time: Date | null;
    tracking_code: string | null;
    customer: Customer;
    orderDetails: OrderDetail[];
    deliveryDriver: DeliveryDriver | null;
}

export interface Customer {
    id_customer: number;
    first_name: string | null;
    last_name: string | null;
    customer_email: string;
    delivery_address: string | null;
    tel_number: string | null;
}

export interface OrderDetail {
    product_id: number;
    quantity: number;
    product: Product;
}

export interface Product {
    prod_code: string;
    prod_name: string;
    prod_price: number;
    prod_url_images: string[]
}

export interface DeliveryDriver {
    first_name: string | null;
    last_name: string | null;
    driver_email: string;
    tel_number: string | null;
    id_driver: number;
}

export interface CreateOrderProps {
    delivery_address: string;
    total_amount: number;
    customer_id: number;
}

export interface OrderDetails{
    product_id:number,
    quantity:number
}

export interface CreateOrderDetailsProps extends OrderDetails {
    order_id: number;
}