import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

export const validateRolDriver = async (req: Request, res: Response, next: NextFunction) => {
    const refreshToken = req.cookies.refreshToken; // Accede al refresh token desde la cookie
    const payload = jwt.decode(refreshToken);

    if (typeof payload === 'object' && payload !== null) {
        payload as jwt.JwtPayload;
        if (payload?.role_id !== 2) {
            res.status(403).json({ status: 403, message: "Access denied. Insufficient permissions." })
            return;
        }
    }
    next();
};
