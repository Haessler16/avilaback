const { body, validationResult } = require('express-validator')
const { AppError } = require('../../shared/errors/AppError')

const validateRegister = [
  body('email').isEmail().withMessage('Email inválido').normalizeEmail(),

  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('El nombre debe tener entre 2 y 50 caracteres')
    .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/)
    .withMessage('El nombre solo puede contener letras y espacios'),

  body('password')
    .isLength({ min: 8 })
    .withMessage('La contraseña debe tener al menos 8 caracteres')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .withMessage(
      'La contraseña debe contener al menos: una minúscula, una mayúscula, un número y un carácter especial',
    ),

  body('confirmPassword').custom((value, { req }) => {
    if (value !== req.body.password) {
      throw new Error('Las contraseñas no coinciden')
    }
    return true
  }),

  (req, res, next) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      const errorMessages = errors.array().map((error) => error.msg)
      throw new AppError(errorMessages.join(', '), 400)
    }
    next()
  },
]

const validateLogin = [
  body('email').isEmail().withMessage('Email inválido').normalizeEmail(),

  body('password').notEmpty().withMessage('La contraseña es requerida'),

  (req, res, next) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      const errorMessages = errors.array().map((error) => error.msg)
      throw new AppError(errorMessages.join(', '), 400)
    }
    next()
  },
]

module.exports = { validateRegister, validateLogin }
