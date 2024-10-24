import { Order } from "../../../interfaces/Orders.interface";

export abstract class CustomerService {
    public abstract sendEmailVerification({ first_name, last_name, email, id }: { first_name:string, last_name:string, email: string, id: number }): Promise<void>;
    public abstract verifyAccount({token}:{token:string}):Promise<boolean>;
    public abstract getOrdersByCustomerId({customer_id}:{customer_id:number}):Promise<Order[]>
}