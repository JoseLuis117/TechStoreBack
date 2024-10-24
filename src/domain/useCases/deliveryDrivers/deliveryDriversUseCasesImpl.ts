import { CreateDeliveryDriver } from '../../../interfaces/deliveryDriver.interface';
import { DeliveryDriverEntity } from '../../entities/deliveryDriver.entity';
import { PrismaRepository } from '../../repository/prismaRepository.signature';
import { DeliveryDriversUseCases } from './deliveryDriversUseCases';
export class DeliveryDriversUseCasesImpl implements DeliveryDriversUseCases {

    constructor(private prismaRepository: PrismaRepository) { }

}