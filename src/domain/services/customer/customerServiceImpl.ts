import jwt from 'jsonwebtoken';
import { EmailService } from "../../../infraestructure/services/emails/email.service";
import { JwtService } from "../../../infraestructure/services/jwt.service";
import { PrismaRepository } from "../../repository/prismaRepository.signature";
import { CustomerService } from "./customerService";
import { Order } from '../../../interfaces/Orders.interface';
export class CustomerServiceImpl implements CustomerService {
    constructor(public prismaRepository: PrismaRepository) { }
    private emailService: EmailService = new EmailService();
    private jwtService: JwtService = new JwtService();
    public async sendEmailVerification({ first_name, last_name, email, id }: { first_name: string, last_name: string, email: string, id: number }): Promise<void> {
        await this.emailService.sendConfirmationEmail({
            email,
            subject: 'Confirma tu cuenta',
            username: first_name.concat(' ').concat(last_name),
        }, id, "/api/auth/verify-account")
    }

    public async verifyAccount({ token }: { token: string; }): Promise<boolean> {
        const payload = this.jwtService.decodeToken({ token });
        const customerId = (payload as jwt.JwtPayload).id;
        const customer = await this.prismaRepository.findCustomerById({ id: customerId })
        if (customer) {
            await this.prismaRepository.verifyAccount({ id: customer.id_customer })
            return true;
        }
        return false;
    }
    public async getOrdersByCustomerId({ customer_id }: { customer_id: number; }): Promise<Order[]> {
        return await this.prismaRepository.getOrdersByCustomerId({ customer_id });
    }
}