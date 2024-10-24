import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { envs } from '../../plugins/envs';
import { PrismaClient } from '@prisma/client';
import { JwtService } from '../../infraestructure/services/jwt.service';

const prisma = new PrismaClient();

export const validateRoleAdmin = async (req: Request, res: Response, next: NextFunction) => {
    const refreshToken = req.cookies.refreshToken; // Accede al refresh token desde la cookie
    const payload =jwt.decode(refreshToken);

    if (typeof payload === 'object' && payload !== null) {
        payload as jwt.JwtPayload;
        if(payload?.role_id !== 1){
            res.status(403).json({status:403, message:"Access denied. Insufficient permissions."})
            return;
        }
    }
    next();
};
