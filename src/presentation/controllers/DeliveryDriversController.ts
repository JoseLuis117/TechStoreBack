import { NextFunction, Request, Response } from "express";

import { PrismaRepository } from "../../domain/repository/prismaRepository.signature";
import { DeliveryDriversUseCases } from "../../domain/useCases/deliveryDrivers/deliveryDriversUseCases";
import { DeliveryDriversService } from "../../domain/services/deliveryDrivers/deliveryDrivers";
import { JwtService } from "../../infraestructure/services/jwt.service";
import { compare } from "bcrypt";

export class DeliveryDriversController {
    constructor(private deliveryDriverUseCases: DeliveryDriversUseCases,
        private deliveryDriverService: DeliveryDriversService,
        private prismaRepository: PrismaRepository) {
    }
    private jwtService: JwtService = new JwtService();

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

    login = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { email, password } = req.body;
            const deliveryDriver = await this.prismaRepository.findDeliveryDriverByEmail({ email })
            if (!deliveryDriver) {
                res.status(400).json({ status: 200, message: "Email is not registered" })
                return;
            }
            const passwordIsCorrect = await compare(password, deliveryDriver.driver_password);
            if (!passwordIsCorrect) {
                res.status(400).json({ status: 400, message: "Incorrect password" })
                return;
            }

            const refreshToken = this.jwtService.generateRefreshToken({ user_id: deliveryDriver.id_driver, role_id: deliveryDriver.role.id_role });
            res.clearCookie('refreshToken');
            res.cookie('refreshToken', refreshToken, {
                httpOnly: true, // Previene el acceso al token desde JavaScript
                secure: process.env.NODE_ENV === 'production', // Solo usa cookies seguras en producción
                maxAge: 7 * 60 * 60 * 1000,
            });
            const exp = Math.floor(Date.now() / 1000) + (60 * 60)
            const user_data = {
                id: deliveryDriver.id_driver,
                email: deliveryDriver.driver_email,
                role: deliveryDriver.role.name,
                exp
            }
            const { driver_password, ...rest } = deliveryDriver;
            const accessToken = this.jwtService.generateAccesToken({ user_data })

            await this.prismaRepository.deleteStoreRefreshTokenByUserId({ user_id: rest.id_driver });
            await this.prismaRepository.storeRefreshToken({ user_id: rest.id_driver, token: refreshToken, expiresAt: new Date(exp * 1000) })

            res.status(200).json({ deliveryDriver: rest, accessToken, message: "Success login", status: 200 });
        } catch (error) {
            next(error);
        }
    }
    getOrders = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id_driver } = req.query;
            if (!id_driver) {
                res.status(400).json({ status: 400, message: "ID Driver is required" })
                return;
            }
            const driverId = parseInt(id_driver as string);
            const orders = await this.deliveryDriverService.getOrdersByIdDriver({ id_driver: driverId })
            res.status(200).json({ orders, status: 200 });
        } catch (error) {
            next(error);
        }
    }
    findAllOrderStatus = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const orderStatus = await this.prismaRepository.findAllOrderStatus();
            res.status(200).json({ orderStatus })
        } catch (error) {
            next(error);
        }
    }
    confirmDelivery = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id_order } = req.body;
            await this.prismaRepository.changeOrderStatus({ id_order, id_order_status: 3 })
            res.status(200).json({ status: 200, message: "Status changed" })
        } catch (error) {
            next(error);
        }
    }
    changePassword = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { newPassword } = req.body;
            const refreshToken = req.cookies['refreshToken'];
            const decodeToken = this.jwtService.decodeToken({ token: refreshToken });
            if (!decodeToken) {
                res.status(400).json({status:400, message:"No refresh token"})
                return;
            }
            
            const newPasswordChanged = await this.deliveryDriverUseCases.changePassword({ id_driver:decodeToken.user_id, newPassword });
            if (!newPasswordChanged) {
                res.status(400).json({ message: "Error changing password", status: 400 })
                return;
            }
            res.status(200).json({ status: 200, message: "Password changed" });
        } catch (error) {
            next(error);
        }
    }
    deleteDriver = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const refreshToken = req.cookies['refreshToken'];
            const decodeToken = this.jwtService.decodeToken({ token: refreshToken });
            if (!decodeToken) {
                res.status(400).json({status:400, message:"No refresh token"})
                return;
            }
            const driverDeleted = await this.deliveryDriverUseCases.deleteAccount({ id_driver:decodeToken.user_id });
            if (!driverDeleted) {
                res.status(400).json({ message: "Error deleting user", status: 400 });
            }
            res.status(200).json({ status: 200, message: "User deleted" })
        } catch (error) {
            next(error)
        }
    }
    updateDriverDetails = async (req: Request, res: Response, next: NextFunction) => {
        const refreshToken = req.cookies.refreshToken;
        const payload = this.jwtService.decodeToken({ token: refreshToken });
        try {
            const deliveryDriver = await this.deliveryDriverUseCases.updateDriverDetails({ ...req.body, id_driver: payload?.user_id })
            if (!deliveryDriver) {
                res.status(400).json({ status: 400, message: "Customer no updated" });
            }
            res.status(200).json({ delivery_driver: deliveryDriver, status: 200, message: "User updated" });
        } catch (error) {
            next(error);
        }
    }
}