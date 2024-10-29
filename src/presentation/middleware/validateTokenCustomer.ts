import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { envs } from '../../plugins/envs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Middleware para verificar el access token
export const validateTokenCustomer = async (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    const refreshToken = req.cookies.refreshToken; // Accede al refresh token desde la cookie
    if (!token) {
        res.status(401).json({ message: "Unauthorized", status: 401 });
        return;
    }

    jwt.verify(token, envs.JWT_SECRET_KEY, async (err, user) => {

        if (err) {

            if (err.name === 'TokenExpiredError') {
                if (!refreshToken) {
                    res.status(401).json({ message: "Refresh token required", status: 401 });
                    return;
                }

                const storedRefreshToken = await prisma.refreshToken.findFirst({ where: { token: refreshToken } });
                
                if (!storedRefreshToken) {
                    res.status(403).json({ message: "Invalid refresh token", status: 403 });
                    return;
                }

                const newAccessToken = jwt.sign({ id: storedRefreshToken.customerId }, envs.JWT_SECRET_KEY, { expiresIn: envs.ACCESS_TOKEN_EXPIRES_IN });

                res.status(200).json({ accessToken: newAccessToken });
                return;
            }

            res.status(403).json({ message: "Forbidden", status: 403 });
            return;
        }
        // Si no hay error, pasamos el control al siguiente middleware
        next();
    });
};
