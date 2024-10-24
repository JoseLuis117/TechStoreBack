import { CreateDeliveryDriver } from "../../../interfaces/deliveryDriver.interface";
import { DeliveryDriverResponse } from "../../../interfaces/DriverResponse.interface";
import { DeliveryDriverEntity } from "../../entities/deliveryDriver.entity";

export abstract class AdminService {
    public abstract sendEmailVerification({ first_name, last_name, driver_email, id_driver }: { first_name:string, last_name:string, driver_email:string, id_driver:number }): Promise<void>;
}