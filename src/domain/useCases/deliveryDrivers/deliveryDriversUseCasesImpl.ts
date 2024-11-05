import { compare, hash } from 'bcrypt';
import { CreateDeliveryDriver, DeliveryDriver } from '../../../interfaces/deliveryDriver.interface';
import { DeliveryDriverEntity } from '../../entities/deliveryDriver.entity';
import { PrismaRepository } from '../../repository/prismaRepository.signature';
import { DeliveryDriversUseCases } from './deliveryDriversUseCases';
import { IDriverDetails } from '../../../interfaces/DriverDetails.interface';
export class DeliveryDriversUseCasesImpl implements DeliveryDriversUseCases {

    constructor(private prismaRepository: PrismaRepository) { }
    public async changePassword({ id_driver, newPassword }: { id_driver: number; newPassword: string; }): Promise<boolean> {
        const driver = await this.prismaRepository.findDeliveryDriverById({ id_driver });
        if (!driver) return false;
        const passwordIsCorrect = compare(newPassword, driver?.driver_password_get);
        if (!passwordIsCorrect) return false;
        newPassword = await hash(newPassword, 10);
        return await this.prismaRepository.changePasswordDriver({ id_driver, newPassword });
    }
    public async deleteAccount({ id_driver }: { id_driver: number; }): Promise<boolean> {
        const driver = await this.prismaRepository.findDeliveryDriverById({ id_driver });
        if (!driver) return false;
        return await this.prismaRepository.deleteAccountDriver({ id_driver });
    }
    public async updateDriverDetails({ first_name, last_name, tel_number, id_driver }: IDriverDetails): Promise<DeliveryDriver> {
        return await this.prismaRepository.updateDriverDetails({ first_name, last_name, tel_number, id_driver });
    }
}