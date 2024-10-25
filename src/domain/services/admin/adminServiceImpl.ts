import { EmailService } from "../../../infraestructure/services/emails/email.service";
import { JwtService } from "../../../infraestructure/services/jwt.service";
import { DriverStatusEntity } from "../../entities/driverStatus.entity";
import { PrismaRepository } from "../../repository/prismaRepository.signature";
import { AdminService } from "./adminService";
import jwt from 'jsonwebtoken';

export class AdminServiceImpl implements AdminService{

    constructor(public prismaRepository: PrismaRepository) { }
    private emailService: EmailService = new EmailService();
    private jwtService: JwtService = new JwtService();

    public async sendEmailVerification({ first_name, last_name, driver_email, id_driver }: { first_name:string, last_name:string, driver_email:string, id_driver:number }): Promise<void> {
        await this.emailService.sendConfirmationEmail({
            email:driver_email,
            subject: 'Confirma tu cuenta',
            username:`${first_name} ${last_name}`
        }, id_driver, "/api/delivery-driver/verify-account")
    }
    public async getAllDeliveryDriverStatus(): Promise<DriverStatusEntity[]> {
        return await this.prismaRepository.getAllDeliveryDriverStatus();
    }
}