import { body } from 'express-validator';

export const addDeliveryDriverValidation = [
    body('driver_email').isEmail().withMessage("Email must be valid"),
    body('last_name').notEmpty().withMessage('Lastname is required'),
    body('driver_password').notEmpty().isLength({min:6}).withMessage('Password must be at least 6 characters long'),
    body('tel_number').notEmpty().isLength({min:10, max:10}).withMessage('Phone number must be 6 characters long'),
    body('first_name').notEmpty().withMessage('Firstname is required')
]

export const deliveryDriversByStatusValidate = [
    body('driver_status_id').notEmpty().isNumeric().withMessage('Driver status is required and should be a number')
]
//delivery_driver_id, id_order
export const updateDeliveryDriverInOrderValidate = [
    body('delivery_driver_id').notEmpty().isNumeric().withMessage('Delivery driver is required and should be a number'),
    body('id_order').notEmpty().isNumeric().withMessage('Order is required and should be a number'),
]
export const deleteOrderValidate = [
    body('id_order').notEmpty().isNumeric().withMessage('ID Order is required')
]
export const deleteDeliveryDriverValidate = [
    body('id_driver').notEmpty().isNumeric().withMessage('Delivery driver id is required and should be a number')
]