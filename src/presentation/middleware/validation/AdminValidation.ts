import { body } from "express-validator";

export const cancelOrderValidation = [
    body('id_order').notEmpty().isNumeric().withMessage('ID Order is required'),
]
export const updateDeliveryTimeValidation = [
    body('id_order').notEmpty().isNumeric().withMessage('ID Order is required'),
    body('estimated_delivery_time').notEmpty().isString().withMessage('Estimated delivery time is required and should be a string')
]
