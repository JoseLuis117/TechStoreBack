import { body } from 'express-validator';

export const CustomerRegisterValidation = [
    body('email').isEmail().withMessage('Email must be valid'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
    body('first_name').notEmpty().withMessage('First name cannot be empty'),
    body('last_name').notEmpty().withMessage('Last name cannot be empty')
];

export const CustomerLoginValidation = [
    body('email').isEmail().withMessage('Email must be valid'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')
]
export const updateCustomerPasswordValidation = [
    body('id_customer').notEmpty().isNumeric().withMessage('ID Customer is required and should be a number'),
    body('newPassword').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')
]
export const deleteCustomerValidation =[
    body('id_customer').notEmpty().isNumeric().withMessage('ID Customer is required and should be a number'),
]