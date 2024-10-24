import { Order } from "../../../interfaces/Orders.interface";

export abstract class OrderService {
    public abstract getAllOrders():Promise<Order[]>;
}