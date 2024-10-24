import { Order } from "../../../interfaces/Orders.interface";
import { PrismaRepository } from "../../repository/prismaRepository.signature";
import { OrderService } from "./orderService";

export class OrderServiceImpl implements OrderService{
    constructor(private prismaRepository:PrismaRepository){}
    public async getAllOrders(): Promise<Order[]> {
        return await this.prismaRepository.getAllOrders();
    }
    
}