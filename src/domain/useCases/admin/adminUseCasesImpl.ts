import { hash } from 'bcrypt';
import { CreateDeliveryDriver } from '../../../interfaces/deliveryDriver.interface';
import { DeliveryDriverEntity } from '../../entities/deliveryDriver.entity';
import { PrismaRepository } from '../../repository/prismaRepository.signature';
import { AdminUseCases } from './adminUseCases';
import { OrderEntity } from '../../entities/order.entity';
import { Order } from '../../../interfaces/Orders.interface';
import { DeliveryDriverResponse } from '../../../interfaces/DriverResponse.interface';
export class AdminUseCasesImpl implements AdminUseCases {

    constructor(private prismaRepository: PrismaRepository) { }

    public async addDeliveryDriver(deliveryDriverData: CreateDeliveryDriver): Promise<DeliveryDriverEntity> {
        deliveryDriverData.driver_password = await hash(deliveryDriverData.driver_password, 10);
        return await this.prismaRepository.addDeliveryDriver(deliveryDriverData);
    }

    public async updateDeliveryDriverInOrder({ delivery_driver_id, id_order }: { delivery_driver_id: number; id_order: number; }): Promise<boolean> {
        return await this.prismaRepository.updateDeliveryDriverInOrder({ delivery_driver_id, id_order });
    }
    public async changeOrderStatus({ id_order_status, id_order }: { id_order_status: number; id_order: number; }): Promise<void> {
        await this.prismaRepository.changeOrderStatus({ id_order_status, id_order });
    }
    public async changeEstimatedDeliveryTimeInOrder({ id_order, estimated_delivery_time }: { id_order: number, estimated_delivery_time: Date }): Promise<Order | null> {
        return await this.prismaRepository.changeEstimatedDeliveryTime({ id_order, estimated_delivery_time });
    }
    public async changeDeliveryDriverStatus({ id_driver, driver_status_id }: { id_driver: number; driver_status_id: number; }): Promise<DeliveryDriverResponse | null> {
        return await this.prismaRepository.changeDeliveryDriverStatus({ id_driver, driver_status_id });
    }
    public async deleteDeliveryDriver({ id_driver }: { id_driver: number; }): Promise<boolean> {
        return await this.prismaRepository.deleteDeliveryDriver({ id_driver });
    }
}