import { errorHandler } from "./presentation/middleware/errorHandler";
import { jwtHandlerErrors } from "./presentation/middleware/jwtHandlerErrors";
import { PrismaHandlerErrors } from "./presentation/middleware/prismaHandlerErrors";
import { requestHandlerErrors } from "./presentation/middleware/requestHandlerErrors";
import { stripeErrorHandler } from "./presentation/middleware/stripeErrorHandler";
import { AdminRoutes } from "./presentation/routes/admin.routes";
import { CustomerRoutes } from "./presentation/routes/customer.routes";
import { DeliveryDriversRoutes } from "./presentation/routes/deliveryDrivers.routes";
import { OrderRoutes } from "./presentation/routes/order.routes";
import { ProductsRoutes } from "./presentation/routes/products.routes";
import { WebhooksRoutes } from "./presentation/routes/webhooks.routes";
import { Server } from "./presentation/server";

(() => {
    server();
})();

function server() {
    const server = new Server();
    const productsRoutes = ProductsRoutes.createProductRoutes();
    const userRoutes = CustomerRoutes.createCustomerRoutes();
    const webhookRoutes = WebhooksRoutes.createWebhookRoutes();
    const deliveryDriversRoutes = DeliveryDriversRoutes.createDeliveryDriversRoutes();
    const adminRoutes = AdminRoutes.createAdminRoutes();
    const ordersRoutes = OrderRoutes.createOrderRoutes();
    server.addRoutes([webhookRoutes]);
    server.addExpresJson();
    server.addRoutes([productsRoutes, userRoutes, deliveryDriversRoutes, adminRoutes, ordersRoutes]);
    server.addMiddlewares([requestHandlerErrors, PrismaHandlerErrors, jwtHandlerErrors, errorHandler, stripeErrorHandler])
    server.run();
}