const { body } = require('express-validator');

const nameValidator = body('name')
  .isString()
  .isLength({ min: 3, max: 60 })
  .withMessage('Name must be between 3 and 60 characters');

const emailValidator = body('email').isEmail().withMessage('Invalid email');

const passwordValidator = body('password')
  .isLength({ min: 8, max: 64 })
  .withMessage('Password must be 8-64 characters')
  .matches(/[A-Z]/).withMessage('Must contain uppercase letter')
  .matches(/[^A-Za-z0-9]/).withMessage('Must contain special char');

const addressValidator = body('address').optional().isLength({ max: 400 });

module.exports = { nameValidator, emailValidator, passwordValidator, addressValidator };
