import { hash } from 'bcrypt';
import { CreateDeliveryDriver } from '../../../interfaces/deliveryDriver.interface';
import { DeliveryDriverEntity } from '../../entities/deliveryDriver.entity';
import { PrismaRepository } from '../../repository/prismaRepository.signature';
import { AdminUseCases } from './adminUseCases';
export class AdminUseCasesImpl implements AdminUseCases {

    constructor(private prismaRepository: PrismaRepository) { }

    public async addDeliveryDriver(deliveryDriverData: CreateDeliveryDriver): Promise<DeliveryDriverEntity> {
        deliveryDriverData.driver_password = await hash(deliveryDriverData.driver_password, 10);
        return await this.prismaRepository.addDeliveryDriver(deliveryDriverData);
    }

    public async updateDeliveryDriverInOrder({ delivery_driver_id, id_order }: { delivery_driver_id: number; id_order: number; }): Promise<boolean> {
        return await this.prismaRepository.updateDeliveryDriverInOrder({delivery_driver_id, id_order});
    }
    public async changeOrderStatus({ id_order_status, id_order }: { id_order_status: number; id_order: number; }): Promise<void> {
        await this.prismaRepository.changeOrderStatus({id_order_status, id_order});
    }
}