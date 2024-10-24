export class OrderDetailsEntity {
    private product_id: number;
    private order_id: number;
    private quantity: number;
    private created_at: Date;
    private updated_at: Date;

    constructor({
        product_id,
        order_id,
        quantity,
        created_at,
        updated_at,
    }: {
        product_id: number;
        order_id: number;
        quantity: number;
        created_at: Date;
        updated_at: Date;
    }) {
        this.product_id = product_id;
        this.order_id = order_id;
        this.quantity = quantity;
        this.created_at = created_at;
        this.updated_at = updated_at;
    }

    // Getters and Setters
    get product_id_get() {
        return this.product_id;
    }

    get order_id_get() {
        return this.order_id;
    }

    get quantity_get() {
        return this.quantity;
    }

    get created_at_get() {
        return this.created_at;
    }

    get updated_at_get() {
        return this.updated_at;
    }
}
