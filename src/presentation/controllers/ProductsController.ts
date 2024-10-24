
import { PrismaRepository } from "../../domain/repository/prismaRepository.signature";
import { ProductsUseCases } from "../../domain/useCases/products/productsUseCases";
import { ProductService } from "../../domain/services/products/productsService";
import { NextFunction, Request, Response } from "express";
import Stripe from "stripe";
import { ProductsInterface } from "../../interfaces/Products.interface";
import { ProductEntity } from "../../domain/entities/product.entity";


export class ProductsController {
    constructor(
        private productsUseCases: ProductsUseCases,
        private productsService: ProductService,
        private prismaRepository: PrismaRepository,
        private stripe: Stripe
    ) {
    }
    private endpointSecret = "whsec_6126ef6cf85bcdfadbaed2ac10b4963df0cf2f6275bb7f95a823ec3e66ac232b";
    getAllProducts = async (req: Request, res: Response, next: NextFunction) => {
        /* const price = await this.stripe.prices.list({product:'prod_R2UrEOIlMW9k7c'})
        console.log(price.data[0].unit_amount); */
        /* const paymentIntent = await this.stripe.paymentIntents.create({
            amount:1,
            currency:'mxn'
        })
        paymentIntent.id */
        const products = await this.productsService.getAllProducts();
        try {
            if (!products) {
                res.status(400).json({ message: "No products in the database", status: 400 })
            }
            res.status(200).json({ products: products, status: 200 })
        } catch (err) {
            next(err);
        }
    }
    
}