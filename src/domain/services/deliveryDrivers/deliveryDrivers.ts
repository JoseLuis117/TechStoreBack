import { DeliveryDriverResponse } from "../../../interfaces/DriverResponse.interface";

export abstract class DeliveryDriversService {
    public abstract getAllDeliveryDrivers():Promise<DeliveryDriverResponse[]>
    public abstract verifyAccount({token}:{token:string}):Promise<boolean>;
    public abstract getDeliveryDriversByStatus({status}:{status:number}):Promise<DeliveryDriverResponse[]>
}