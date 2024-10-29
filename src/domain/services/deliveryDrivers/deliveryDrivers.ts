import { DeliveryDriverOrders } from "../../../interfaces/deliveryDriver.interface";
import { DeliveryDriverResponse } from "../../../interfaces/DriverResponse.interface";

export abstract class DeliveryDriversService {
    public abstract getAllDeliveryDrivers():Promise<DeliveryDriverResponse[]>
    public abstract verifyAccount({token}:{token:string}):Promise<boolean>;
    public abstract getDeliveryDriversByStatus({status}:{status:number}):Promise<DeliveryDriverResponse[]>
    public abstract getOrdersByIdDriver({ id_driver }: { id_driver: number }): Promise<DeliveryDriverOrders[]>

}