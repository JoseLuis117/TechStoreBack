import { CustomerEntity } from "../domain/entities/customer.entity";

interface AuthTokens {
    accessToken: string;
    refreshToken: string;
}
export interface CustomerReturnData{
    id_customer: number;
    customer_email: string;
    created_at: Date;
    updated_at: Date;
    first_name: string | null;
    last_name: string | null;
    delivery_address: string | null;
    tel_number: string | null;
    role_id: number;
}
interface LoginCustomer {
    customer: CustomerReturnData;
    tokens: AuthTokens;
}

// El tipo completo, que incluye el caso de retorno `null`:
export type LoginCustomerResponse = LoginCustomer | null;