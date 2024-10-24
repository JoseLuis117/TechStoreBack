import { ProductEntity } from "../../entities/product.entity";
import { PrismaRepository } from "../../repository/prismaRepository.signature";
import { ProductService } from "./productsService";

export class ProductServiceImpl implements ProductService{
    constructor(public prismaRepository: PrismaRepository) { }

    public async getAllProducts(): Promise<any[]> {
        return await this.prismaRepository.getAllProducts();
    }

}