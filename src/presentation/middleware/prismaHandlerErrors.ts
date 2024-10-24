import { Prisma } from "@prisma/client";
import { ErrorRequestHandler } from "express";

export const PrismaHandlerErrors: ErrorRequestHandler = async (err, req, res, next) => {
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
        res.status(400).json({
            status: 400,
            code: err.code,
            message: 'Error in the database request.',
        });
        return;
    }

    if (err instanceof Prisma.PrismaClientUnknownRequestError) {
        res.status(500).json({
            status: 500,
            name: err.name,
            message: 'Unknown error occurred while making the database request.',
        });
        return;
    }

    if (err instanceof Prisma.PrismaClientRustPanicError) {
        res.status(500).json({
            status: 500,
            name: err.name,
            message: 'Critical error in the database client.',
        });
        return;
    }

    if (err instanceof Prisma.PrismaClientInitializationError) {
        res.status(500).json({
            status: 500,
            name: err.name,
            message: 'Failed to initialize the database client.',
        });
        return;
    }

    if (err instanceof Prisma.PrismaClientValidationError) {
        res.status(400).json({
            status: 400,
            name: err.name,
            message: 'Validation error in the database operation.',
        });
        return;
    }
    next(err);
}
