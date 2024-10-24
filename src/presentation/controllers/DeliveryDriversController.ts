import { NextFunction, Request, Response } from "express";

import { PrismaRepository } from "../../domain/repository/prismaRepository.signature";
import { DeliveryDriversUseCases } from "../../domain/useCases/deliveryDrivers/deliveryDriversUseCases";
import { DeliveryDriversService } from "../../domain/services/deliveryDrivers/deliveryDrivers";

export class DeliveryDriversController {
    constructor(private deliveryDriverUseCases: DeliveryDriversUseCases,
        private deliveryDriverService: DeliveryDriversService,
        private prismaRepository: PrismaRepository) {
    }

    getDeliveryDrivers = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { status } = req.query;
            const statusNumber = status ? parseInt(status as string, 10) : undefined;

            const drivers = statusNumber
                ? await this.deliveryDriverService.getDeliveryDriversByStatus({ status: statusNumber })
                : await this.deliveryDriverService.getAllDeliveryDrivers();

            res.status(200).json(drivers);
        } catch (error) {
            next(error);
        }
    }

    verifyAccount = async (req: Request, res: Response, next: NextFunction) => {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            res.status(401).json({ message: 'No authorization header provided' });
            return;
        }
        const token = authHeader.replace('Bearer ', '');
        try {
            const verify = await this.deliveryDriverService.verifyAccount({ token });
            res.status(200).json({ message: "Account verified" });
        } catch (err) {
            next(err)
        }
    }

}