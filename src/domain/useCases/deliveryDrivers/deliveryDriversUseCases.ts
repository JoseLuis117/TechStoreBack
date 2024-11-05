import { CreateDeliveryDriver, DeliveryDriver } from "../../../interfaces/deliveryDriver.interface";
import { IDriverDetails } from "../../../interfaces/DriverDetails.interface";
import { DeliveryDriverEntity } from "../../entities/deliveryDriver.entity";

export abstract class DeliveryDriversUseCases{
    /* public abstract loginDeliveryDriver({email, password}:{email:string, password:string}):Promise< */
    public abstract changePassword({ id_driver, newPassword }: { id_driver: number, newPassword: string }): Promise<boolean>
    public abstract deleteAccount({ id_driver }: { id_driver: number }): Promise<boolean>
    public abstract updateDriverDetails({ first_name, last_name, tel_number, id_driver }: IDriverDetails): Promise<DeliveryDriver> 
}