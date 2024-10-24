import { Router } from "express";
import { OrdersController } from "../controllers/OrdersController";
import { OrderUseCasesImpl } from "../../domain/useCases/orders/orderUseCasesImpl";
import { PostgresqlRepositoryImpl } from "../../infraestructure/repository/prismRepositoryImpl";
import { PrismaDatasourceImpl } from "../../infraestructure/datasource/prisma.datasource";
import { OrderServiceImpl } from "../../domain/services/orders/orderServiceImpl";
import { validateTokenAdmin } from "../middleware/validateTokenAdmin";
import { validateRoleAdmin } from "../middleware/validateRoleAdmin";
const prismaDatasource = new PrismaDatasourceImpl();
const prismaRepository = new PostgresqlRepositoryImpl(prismaDatasource);
const orderUseCases = new OrderUseCasesImpl(prismaRepository);
const orderService = new OrderServiceImpl(prismaRepository)
const orderController = new OrdersController(orderUseCases, orderService, prismaRepository);
export class OrderRoutes {
    static createOrderRoutes(): Router {
        const router = Router();
        router.get('/api/orders', [validateTokenAdmin, validateRoleAdmin], orderController.getAllOrders);
        return router;
    }
}