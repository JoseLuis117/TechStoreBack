import { ErrorRequestHandler, Request, Response } from "express";
import { validationResult } from "express-validator";

export const requestHandlerErrors: ErrorRequestHandler = async (err, req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const formattedErrors: { [key: string]: [string] } = {};
        errors.array().forEach(error => {
            if (error.type === 'field') {
                formattedErrors[error.path] = error.msg;
            }
        });
        res.status(400).json(formattedErrors);
        return;
    }
    next(err);
}