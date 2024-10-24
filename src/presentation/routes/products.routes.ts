import { Request, Response, Router } from "express";
import { CustomerRegisterValidation } from "../middleware/validation/CustomerValidation";
import { PostgresqlRepositoryImpl } from "../../infraestructure/repository/prismRepositoryImpl";
import { PrismaDatasourceImpl } from "../../infraestructure/datasource/prisma.datasource";
import { ProductServiceImpl } from "../../domain/services/products/productsServiceImpl";
import { ProductsUseCasesImpl } from "../../domain/useCases/products/ProductsUseCasesImpl";
import { ProductsController } from "../controllers/ProductsController";
import { Stripe } from "stripe";
import express from 'express';
import { validateTokenCustomer } from "../middleware/validateTokenCustomer";
const prismaRepository = new PostgresqlRepositoryImpl(new PrismaDatasourceImpl());
const productsService = new ProductServiceImpl(prismaRepository);
const productsUseCases = new ProductsUseCasesImpl(prismaRepository);
const stripe = new Stripe('sk_test_51PAKNwHOAHCs9MdpJ1PVlC1U0RRLzU7E0AtUvjUxpxWwd46or7j6APjVeJJIzrVHu8dRs23CLt656wRMgl6aUeD200TR6OsXfF', { typescript: true })
const productsController = new ProductsController(productsUseCases, productsService, prismaRepository, stripe);
export class ProductsRoutes {
    static createProductRoutes(): Router {
        const routes = Router();
        routes.get('/api/products', productsController.getAllProducts);
        return routes;
    }
}