import { ErrorRequestHandler } from "express";
import { validationResult } from "express-validator";

export const errorHandler: ErrorRequestHandler = async (err, req, res, next) => {

    if (err.name === 'ValidationError') {
        res.status(400).json({
            status: 400,
            name: err.name,
            message: err.message || 'Provided data is not valid.',
        });
        return;
    }

    if (err.name === 'UnauthorizedError') {
        res.status(401).json({
            status: 401,
            message: 'You are not authorized to access this resource.',
        });
        return;
    }

    if (err.name === 'ForbiddenError') {
        res.status(403).json({
            status: 403,
            message: 'You do not have permission to access this resource.',
        });
        return;
    }

    if (err.status === 404) {
        res.status(404).json({
            status: 404,
            message: 'Resource not found.',
        });
        return;
    }

    if(err.name==="User exist"){
        res.status(400).json({
            status:400,
            message:"Email is already taken"
        })
        return;
    }
    console.log(err);
    // Default response for internal server errors
    res.status(500).json({
        status: 500,
        message: 'Internal server error.',
    });
};

