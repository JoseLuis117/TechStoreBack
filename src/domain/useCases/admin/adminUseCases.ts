import { CreateDeliveryDriver } from "../../../interfaces/deliveryDriver.interface";
import { DeliveryDriverResponse } from "../../../interfaces/DriverResponse.interface";
import { Order } from "../../../interfaces/Orders.interface";
import { DeliveryDriverEntity } from "../../entities/deliveryDriver.entity";
import { OrderEntity } from "../../entities/order.entity";

export abstract class AdminUseCases{
    public abstract addDeliveryDriver(deliveryDriverData:CreateDeliveryDriver):Promise<DeliveryDriverEntity>
    public abstract updateDeliveryDriverInOrder({delivery_driver_id, id_order}:{delivery_driver_id:number, id_order:number}):Promise<boolean>
    public abstract changeOrderStatus({ id_order_status, id_order }: { id_order_status: number, id_order: number }): Promise<void>
    public abstract changeEstimatedDeliveryTimeInOrder({ id_order, estimated_delivery_time }: { id_order: number, estimated_delivery_time: Date }): Promise<Order | null>
    public abstract changeDeliveryDriverStatus({ id_driver, driver_status_id }: { id_driver: number; driver_status_id: number; }): Promise<DeliveryDriverResponse | null>
    public abstract deleteDeliveryDriver({ id_driver }: { id_driver: number }): Promise<boolean>;
}