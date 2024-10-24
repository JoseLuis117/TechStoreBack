import { CreateDeliveryDriver } from "../../../interfaces/deliveryDriver.interface";
import { DeliveryDriverEntity } from "../../entities/deliveryDriver.entity";

export abstract class AdminUseCases{
    public abstract addDeliveryDriver(deliveryDriverData:CreateDeliveryDriver):Promise<DeliveryDriverEntity>
    public abstract updateDeliveryDriverInOrder({delivery_driver_id, id_order}:{delivery_driver_id:number, id_order:number}):Promise<boolean>
    public abstract changeOrderStatus({ id_order_status, id_order }: { id_order_status: number, id_order: number }): Promise<void>
}