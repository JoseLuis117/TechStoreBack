import { NextFunction, Request, Response } from "express";
import { PrismaRepository } from "../../domain/repository/prismaRepository.signature";
import { OrderService } from "../../domain/services/orders/orderService";
import { OrderUseCases } from "../../domain/useCases/orders/orderUseCases";

export class OrdersController {
    constructor(private orderUseCases: OrderUseCases, private orderService: OrderService, private prismaRepository: PrismaRepository) { }
    getAllOrders = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const orders = await this.orderService.getAllOrders();
            res.status(200).json(orders);
        } catch (error) {
            next(error);
        }
    }
}