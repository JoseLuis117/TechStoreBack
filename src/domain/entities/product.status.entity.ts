export class ProductStatusEntity {
    private id_product_status: number;
    private name: string;

    constructor(id_product_status: number, name: string) {
        this.id_product_status = id_product_status;
        this.name = name;
    }

    // Getters and Setters
    get id_product_status_get() {
        return this.id_product_status;
    }

    get name_get() {
        return this.name;
    }

    set name_set(value: string) {
        this.name = value;
    }
}
