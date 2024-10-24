export class OrderEntity {
    private id_order: number;
    private delivery_address: string;
    private total_amount: number;
    private customer_id: number;
    private order_status_id: number;
    private delivery_driver_id: number | null; // Se mantiene como nullable
    private estimated_delivery_time: Date | null; // Cambiado a | null
    private actual_delivery_time: Date | null; // Cambiado a | null
    private tracking_code: string | null; // Cambiado a | null
    private created_at: Date;
    private updated_at: Date;

    constructor({
        id_order,
        delivery_address,
        total_amount,
        customer_id,
        order_status_id,
        created_at,
        updated_at,
        delivery_driver_id,
        estimated_delivery_time,
        actual_delivery_time,
        tracking_code,
    }: {
        id_order: number;
        delivery_address: string;
        total_amount: number;
        customer_id: number;
        order_status_id: number;
        created_at: Date;
        updated_at: Date;
        delivery_driver_id: number | null;
        estimated_delivery_time: Date | null; // Cambiado a | null
        actual_delivery_time: Date | null; // Cambiado a | null
        tracking_code: string | null; // Cambiado a | null
    }) {
        this.id_order = id_order;
        this.delivery_address = delivery_address;
        this.total_amount = total_amount;
        this.customer_id = customer_id;
        this.order_status_id = order_status_id;
        this.delivery_driver_id = delivery_driver_id;
        this.estimated_delivery_time = estimated_delivery_time;
        this.actual_delivery_time = actual_delivery_time;
        this.tracking_code = tracking_code;
        this.created_at = created_at;
        this.updated_at = updated_at;
    }

    // Getters and Setters
    get id_order_get() {
        return this.id_order;
    }

    get delivery_address_get() {
        return this.delivery_address;
    }

    set delivery_address_set(value: string) {
        this.delivery_address = value;
    }

    get total_amount_get() {
        return this.total_amount;
    }

    get customer_id_get() {
        return this.customer_id;
    }

    get order_status_id_get() {
        return this.order_status_id;
    }

    get delivery_driver_id_get() {
        return this.delivery_driver_id;
    }

    set delivery_driver_id_set(value: number | null) {
        this.delivery_driver_id = value;
    }

    get estimated_delivery_time_get() {
        return this.estimated_delivery_time;
    }

    set estimated_delivery_time_set(value: Date | null) { // Cambiado a | null
        this.estimated_delivery_time = value;
    }

    get actual_delivery_time_get() {
        return this.actual_delivery_time;
    }

    set actual_delivery_time_set(value: Date | null) { // Cambiado a | null
        this.actual_delivery_time = value;
    }

    get tracking_code_get() {
        return this.tracking_code;
    }

    set tracking_code_set(value: string | null) { // Cambiado a | null
        this.tracking_code = value;
    }

    get created_at_get() {
        return this.created_at;
    }

    get updated_at_get() {
        return this.updated_at;
    }
}
