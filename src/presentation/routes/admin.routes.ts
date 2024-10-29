import { Router } from "express";
import { CustomerController } from "../controllers/CustomerController";
import { CustomerUseCasesImpl } from "../../domain/useCases/customer/customerUseCasesImpl";
import { CustomerServiceImpl } from "../../domain/services/customer/customerServiceImpl";
import { PrismaDatasourceImpl } from "../../infraestructure/datasource/prisma.datasource";
import { PostgresqlRepositoryImpl } from "../../infraestructure/repository/prismRepositoryImpl";
import { CustomerLoginValidation, CustomerRegisterValidation } from "../middleware/validation/CustomerValidation";
import { validateTokenCustomer } from "../middleware/validateTokenCustomer";
import { DeliveryDriversServiceImpl } from "../../domain/services/deliveryDrivers/deliveryDriversImpl";
import { DeliveryDriversUseCasesImpl } from "../../domain/useCases/deliveryDrivers/deliveryDriversUseCasesImpl";
import { DeliveryDriversController } from "../controllers/DeliveryDriversController";
import { validateTokenAdmin } from "../middleware/validateTokenAdmin";
import { AdminServiceImpl } from "../../domain/services/admin/adminServiceImpl";
import { AdminUseCasesImpl } from "../../domain/useCases/admin/adminUseCasesImpl";
import { AdminController } from "../controllers/AdminController";
import { validateRoleAdmin } from "../middleware/validateRoleAdmin";
import { addDeliveryDriverValidation, deleteDeliveryDriverValidate, updateDeliveryDriverInOrderValidate } from "../middleware/validation/DeliveryDriverValidation";
import { cancelOrderValidation, updateDeliveryTimeValidation } from "../middleware/validation/AdminValidation";
const prismaRepository = new PostgresqlRepositoryImpl(new PrismaDatasourceImpl());
const adminService = new AdminServiceImpl(prismaRepository);
const adminUseCases = new AdminUseCasesImpl(prismaRepository);
const adminController = new AdminController(adminUseCases, adminService, prismaRepository);

export class AdminRoutes {
    constructor() { }
    static createAdminRoutes(): Router {

        const routes = Router();
        routes.post('/api/admin/delivery-driver', addDeliveryDriverValidation, [validateTokenAdmin, validateRoleAdmin], adminController.addDeliveryDriver)
        routes.patch('/api/admin/delivery-driver/order', updateDeliveryDriverInOrderValidate, [validateTokenAdmin, validateRoleAdmin], adminController.updateDeliveryDriverInOrder)
        routes.patch('/api/admin/order', cancelOrderValidation, [validateTokenAdmin, validateRoleAdmin], adminController.cancelOrder)
        routes.patch('/api/admin/order/delivery-time', updateDeliveryTimeValidation, [validateTokenAdmin, validateRoleAdmin], adminController.changeDeliveryTimeInOrder)

        routes.get('/api/admin/drivers-status', [validateTokenAdmin, validateRoleAdmin], adminController.getAllDeliveryDriverStatus);
        routes.patch('/api/admin/drivers-status', [validateTokenAdmin, validateRoleAdmin], adminController.changeDeliveryDriverStatus);

        routes.delete('/api/admin/delivery-driver', deleteDeliveryDriverValidate ,[validateTokenAdmin, validateRoleAdmin], adminController.deleteDeliveryDriver);
        return routes;
    }
}