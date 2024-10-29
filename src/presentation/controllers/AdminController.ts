import { NextFunction, Request, Response } from "express";

import { PrismaRepository } from "../../domain/repository/prismaRepository.signature";
import { AdminUseCases } from "../../domain/useCases/admin/adminUseCases";
import { AdminService } from "../../domain/services/admin/adminService";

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
            const { delivery_driver_id, id_order } = req.body;
            const deliveryDriverUpdated = await this.adminUseCases.updateDeliveryDriverInOrder({ delivery_driver_id, id_order });
            if (deliveryDriverUpdated) {
                await this.adminUseCases.changeOrderStatus({ id_order_status: 2, id_order })
                res.status(200).json({ status: 200, message: "Delivery Driver Updated" })
                return;
            }

            res.status(400).json({ status: 400, message: "Update error" })
            return;
        } catch (error) {
            next(error);
        }
    }
    cancelOrder = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id_order } = req.body;
            await this.adminUseCases.changeOrderStatus({ id_order, id_order_status: 4 });
            res.status(200).json({ status: 200, message: "Order canceled" });
        } catch (error) {
            next(error);
        }
    }
    changeDeliveryTimeInOrder = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id_order, estimated_delivery_time: time } = req.body
            const estimated_delivery_time = new Date(time);
            const order = await this.adminUseCases.changeEstimatedDeliveryTimeInOrder({ id_order, estimated_delivery_time });
            order ? res.status(200).json({ status: 200, order }) : res.status(400).json({ status: 400, message: "Error updating order" })
        } catch (error) {
            next(error);
        }
    }
    getAllDeliveryDriverStatus = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const driversStatus = await this.adminService.getAllDeliveryDriverStatus();
            driversStatus ? res.status(200).json({ status: 200, driverStatus: driversStatus }) : res.status(400).json({ status: 400 })
        } catch (error) {
            next(error);
        }
    }
    changeDeliveryDriverStatus = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id_driver, driver_status_id } = req.body;
            const driverStatus = await this.adminUseCases.changeDeliveryDriverStatus({ id_driver, driver_status_id })
            driverStatus ? res.status(200).json({ status: 200, driverStatus: driverStatus }) : res.status(400).json({ status: 400 });
        } catch (error) {
            next(error);
        }
    }
    deleteDeliveryDriver = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id_driver } = req.body;
            const deliveryDriverDeleted = await this.adminUseCases.deleteDeliveryDriver({ id_driver });
            deliveryDriverDeleted ?
                res.status(200).json({ message: "Delivery driver deleted", status: 200 })
                : res.status(400).json({ status: 400, message: "Error deleting delivery driver" })
        } catch (error) {
            next(error);
        }
    }
}