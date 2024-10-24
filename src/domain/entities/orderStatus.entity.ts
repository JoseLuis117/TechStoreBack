export class OrderStatusEntity {
    private id_order_status: number;
    private name: string;

    constructor({
        id_order_status,
        name,
    }: {
        id_order_status: number;
        name: string;
    }) {
        this.id_order_status = id_order_status;
        this.name = name;
    }

    // Getters and Setters
    get id_order_status_get() {
        return this.id_order_status;
    }

    get name_get() {
        return this.name;
    }

    set name_set(value: string) {
        this.name = value;
    }
}
