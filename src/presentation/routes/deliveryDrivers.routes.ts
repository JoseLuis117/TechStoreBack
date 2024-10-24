import { Router } from "express";
import { PrismaDatasourceImpl } from "../../infraestructure/datasource/prisma.datasource";
import { PostgresqlRepositoryImpl } from "../../infraestructure/repository/prismRepositoryImpl";
import { DeliveryDriversServiceImpl } from "../../domain/services/deliveryDrivers/deliveryDriversImpl";
import { DeliveryDriversUseCasesImpl } from "../../domain/useCases/deliveryDrivers/deliveryDriversUseCasesImpl";
import { DeliveryDriversController } from "../controllers/DeliveryDriversController";
import { validateTokenAdmin } from "../middleware/validateTokenAdmin";
import { validateRoleAdmin } from "../middleware/validateRoleAdmin";
import { deliveryDriversByStatusValidate } from "../middleware/validation/DeliveryDriverValidation";
const prismaRepository = new PostgresqlRepositoryImpl(new PrismaDatasourceImpl());
const deliveryDriversService = new DeliveryDriversServiceImpl(prismaRepository);
const deliveryDriversUsesCases = new DeliveryDriversUseCasesImpl(prismaRepository);
const deliveryDriversController = new DeliveryDriversController(deliveryDriversUsesCases, deliveryDriversService, prismaRepository);

export class DeliveryDriversRoutes {
    constructor() { }
    static createDeliveryDriversRoutes(): Router {

        const routes = Router();
        routes.get('/api/delivery-drivers', [validateTokenAdmin, validateRoleAdmin], deliveryDriversController.getDeliveryDrivers);
        routes.get('/api/delivery-driver/verify-account', deliveryDriversController.verifyAccount)
        return routes;
    }
}