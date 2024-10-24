

import { ErrorRequestHandler } from "express";
import { JsonWebTokenError, NotBeforeError, TokenExpiredError } from "jsonwebtoken";
export const jwtHandlerErrors: ErrorRequestHandler = async (err, req, res, next) => {
    if (err instanceof JsonWebTokenError) {
        res.status(400).json({
            status: 400,
            name: err.name,
            message: 'Invalid token',
        });
        return;
    }

    if (err instanceof TokenExpiredError) {
        res.status(401).json({
            status: 401,
            name: err.name,
            message: 'The token has expired',
        });
        return;
    }

    if (err instanceof NotBeforeError) {
        res.status(400).json({
            status: 400,
            name: err.name,
            message: 'The token is not valid yet',
        });
        return;
    }
    next(err);
}
