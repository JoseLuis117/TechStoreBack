export class ProductEntity {
    private id_product: number;
    private prod_code: string;
    private prod_name: string;
    private prod_description: string;
    private prod_url_images: string[];
    private prod_price: number;
    private prod_category: string;
    private prod_quantity: number;
    private prod_rating: number | null;
    private prod_inventory_status_id: number;
    private created_at: Date;
    private updated_at: Date;
    private stripe_product_id:string | null;

    constructor({
        id_product,
        prod_code,
        prod_name,
        prod_description,
        prod_url_images,
        prod_price,
        prod_category,
        prod_quantity,
        prod_inventory_status_id,
        created_at,
        updated_at,
        prod_rating,
        stripe_product_id
    }: {
        id_product: number;
        prod_code: string;
        prod_name: string;
        prod_description: string;
        prod_url_images: string[];
        prod_price: number;
        prod_category: string;
        prod_quantity: number;
        prod_inventory_status_id: number;
        created_at: Date;
        updated_at: Date;
        prod_rating: number | null;
        stripe_product_id:string | null;
    }) {
        this.id_product = id_product;
        this.prod_code = prod_code;
        this.prod_name = prod_name;
        this.prod_description = prod_description;
        this.prod_url_images = prod_url_images;
        this.prod_price = prod_price;
        this.prod_category = prod_category;
        this.prod_quantity = prod_quantity;
        this.prod_inventory_status_id = prod_inventory_status_id;
        this.created_at = created_at;
        this.updated_at = updated_at;
        this.prod_rating = prod_rating;
        this.stripe_product_id = stripe_product_id;
    }

    get stripe_product_id_get(){
        return this.stripe_product_id;
    }

    // Getters and Setters
    get id_product_get() {
        return this.id_product;
    }

    get prod_code_get() {
        return this.prod_code;
    }

    get prod_name_get() {
        return this.prod_name;
    }

    get prod_description_get() {
        return this.prod_description;
    }

    get prod_url_images_get() {
        return this.prod_url_images;
    }

    get prod_price_get() {
        return this.prod_price;
    }

    get prod_category_get() {
        return this.prod_category;
    }

    get prod_quantity_get() {
        return this.prod_quantity;
    }

    get prod_rating_get() {
        return this.prod_rating;
    }

    set stripe_product_id_set(value:string | null){
        this.stripe_product_id = value;
    }

    set prod_rating_get(value: number | null) {
        this.prod_rating = value;
    }

    get prod_inventory_status_id_get() {
        return this.prod_inventory_status_id;
    }

    get created_at_get() {
        return this.created_at;
    }

    get updated_at_get() {
        return this.updated_at;
    }
}