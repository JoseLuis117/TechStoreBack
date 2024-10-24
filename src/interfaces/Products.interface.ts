export interface ProductsInterface {
    id_product: number;
    prod_code: string;
    prod_name: string;
    prod_description: string;
    prod_url_images: string[];
    prod_price: number;
    prod_category: string;
    prod_quantity: number;
    prod_rating: number;
    prod_inventory_status_id: number;
    created_at: Date;
    updated_at: Date;
    stripe_product_id: string;
    productStatus: ProductStatus;
    totalInCart:number;
}
export interface ProductStatus {
    name: Name;
}
export enum Name {
    InStock = "In stock",
    LowStock = "Low stock",
    OutOfStock = "Out of stock",
}