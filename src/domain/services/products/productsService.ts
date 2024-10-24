import { ProductEntity } from "../../entities/product.entity";

export abstract class ProductService {
    public abstract getAllProducts():Promise<any[]> 
}