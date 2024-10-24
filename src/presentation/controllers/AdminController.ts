import { NextFunction, Request, Response } from "express";

import { PrismaRepository } from "../../domain/repository/prismaRepository.signature";
import { AdminUseCases } from "../../domain/useCases/admin/adminUseCases";
import { AdminService } from "../../domain/services/admin/adminService";
import { validationResult } from "express-validator";

export class AdminController {
    constructor(private adminUseCases: AdminUseCases,
        private adminService: AdminService,
        private prismaRepository: PrismaRepository) {
    }

    addDeliveryDriver = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const deliveryDriver = await this.prismaRepository.verifyIfExistDeliveryDriver({ driver_email: req.body.driver_email });
            if (!deliveryDriver) {
                const newDeliveryDriver = await this.adminUseCases.addDeliveryDriver(req.body);
                await this.adminService.sendEmailVerification(
                    {
                        driver_email: newDeliveryDriver.driver_email_get,
                        first_name: newDeliveryDriver.first_name_get!,
                        last_name: newDeliveryDriver.last_name_get!,
                        id_driver: newDeliveryDriver.id_driver_get
                    });
                res.status(200).json({ status: 200, message: "We have sent you a verification email" })
                return;
            }
            await this.adminService.sendEmailVerification({
                driver_email: deliveryDriver.driver_email_get,
                id_driver: deliveryDriver.id_driver_get,
                first_name: deliveryDriver.first_name_get!,
                last_name: deliveryDriver.last_name_get!
            });
            res.status(200).json({ status: 200, message: "We have resent you a verification email" })
        } catch (error) {
            next(error);
        }
    }
    updateDeliveryDriverInOrder = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const {delivery_driver_id, id_order} = req.body;
            const deliveryDriverUpdated = await this.adminUseCases.updateDeliveryDriverInOrder({delivery_driver_id,id_order});
            if(deliveryDriverUpdated){
                await this.adminUseCases.changeOrderStatus({id_order_status:2, id_order})
                res.status(200).json({status:200, message:"Delivery Driver Updated"})
                return;
            }

            res.status(400).json({status:400, message:"Update error"})
            return;
        } catch (error) {
            next(error);
        }
    }
}