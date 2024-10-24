import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { envs } from '../../plugins/envs';
import { PrismaClient } from '@prisma/client';
import { JwtService } from '../../infraestructure/services/jwt.service';

const prisma = new PrismaClient();

// Middleware para verificar el access token
export const validateTokenAdmin = async (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    const refreshToken = req.cookies.refreshToken; // Accede al refresh token desde la cookie
    const jwtService: JwtService = new JwtService();
    if (!token) {
        res.status(401).json({ message: "No access token", status: 401 });
        return;
    }

    jwt.verify(token, envs.JWT_SECRET_KEY, async (err, user) => {
        if (err) {
            if (err.name === 'TokenExpiredError') {
                if (!refreshToken) {
                    return res.status(401).json({ message: "Refresh token required", status: 401 });
                }

                try {
                    const storedRefreshToken = await prisma.refreshToken.findFirst({ where: { token: refreshToken } });
                    if (!storedRefreshToken) {
                        return res.status(403).json({ message: "Invalid refresh token", status: 403 });
                    }

                    // Generar un nuevo access token
                    const newAccessToken = jwt.sign({ id: storedRefreshToken.customerId }, envs.JWT_SECRET_KEY, { expiresIn: envs.ACCESS_TOKEN_EXPIRES_IN });
                    // Retornar el nuevo access token
                    res.status(200).json({ accessToken: newAccessToken });
                    return;
                } catch (databaseError) {
                    console.error("Database error:", databaseError);
                    return res.status(500).json({ message: "Internal server error", status: 500 });
                }
            }
            return res.status(403).json({ message: "Forbidden", status: 403 });
        }

        next();
    });
};
