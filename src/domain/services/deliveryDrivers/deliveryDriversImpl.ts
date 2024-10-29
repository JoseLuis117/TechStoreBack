import { JwtService } from "../../../infraestructure/services/jwt.service";
import { DeliveryDriverOrders } from "../../../interfaces/deliveryDriver.interface";
import { DeliveryDriverResponse } from "../../../interfaces/DriverResponse.interface";
import { OrderEntity } from "../../entities/order.entity";
import { PrismaRepository } from "../../repository/prismaRepository.signature";
import { DeliveryDriversService } from "./deliveryDrivers";
import jwt from 'jsonwebtoken';
export class DeliveryDriversServiceImpl implements DeliveryDriversService {

    constructor(public prismaRepository: PrismaRepository) { }

    private jwtService: JwtService = new JwtService();

    public async getAllDeliveryDrivers(): Promise<DeliveryDriverResponse[]> {
        return await this.prismaRepository.getAllDeliveryDrivers();
    }
    public async verifyAccount({ token }: { token: string; }): Promise<boolean> {
        const payload = this.jwtService.decodeToken({ token });
        const driverId = (payload as jwt.JwtPayload).id;
        const driver = await this.prismaRepository.findDeliveryDriverById({ id_driver: driverId })
        if (driver) {
            await this.prismaRepository.verifyDeliveryDriverAccount({ id_driver: driverId })
            return true;
        }
        return false;
    }
    public async getDeliveryDriversByStatus({ status }: { status: number; }): Promise<DeliveryDriverResponse[]> {
        return await this.prismaRepository.getDeliveryDriversByStatus({ status });
    }
    public async getOrdersByIdDriver({ id_driver }: { id_driver: number; }): Promise<DeliveryDriverOrders[]> {
        return await this.prismaRepository.getOrdersByIdDriver({ id_driver });
    }
}