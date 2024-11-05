import { Router } from "express";
import { PrismaDatasourceImpl } from "../../infraestructure/datasource/prisma.datasource";
import { PostgresqlRepositoryImpl } from "../../infraestructure/repository/prismRepositoryImpl";
import { DeliveryDriversServiceImpl } from "../../domain/services/deliveryDrivers/deliveryDriversImpl";
import { DeliveryDriversUseCasesImpl } from "../../domain/useCases/deliveryDrivers/deliveryDriversUseCasesImpl";
import { DeliveryDriversController } from "../controllers/DeliveryDriversController";
import { validateTokenAdmin } from "../middleware/validateTokenAdmin";
import { validateRoleAdmin } from "../middleware/validateRoleAdmin";
import { deliveryDriversByStatusValidate } from "../middleware/validation/DeliveryDriverValidation";
import { validateTokenCustomer } from "../middleware/validateTokenCustomer";
import { validateRolDriver } from "../middleware/validateRoleDriver";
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
        routes.post('/api/delivery-driver/login', deliveryDriversController.login);
        routes.get('/api/delivery-driver/orders', [validateTokenCustomer, validateRolDriver], deliveryDriversController.getOrders)
        routes.get('/api/delivery-driver/orders/status', [validateTokenCustomer, validateRolDriver], deliveryDriversController.findAllOrderStatus)
        routes.patch('/api/delivery-driver/order/status', [validateTokenCustomer, validateRolDriver], deliveryDriversController.confirmDelivery)
        
        routes.patch('/api/delivery-drivers/password',[validateTokenCustomer, validateRolDriver], deliveryDriversController.changePassword);
        routes.delete('/api/delivery-driver', [validateTokenCustomer, validateRolDriver], deliveryDriversController.deleteDriver);
        routes.patch('/api/delivery-driver', [validateTokenCustomer, validateRolDriver], deliveryDriversController.updateDriverDetails);
        return routes;
    }
}