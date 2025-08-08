const { body, validationResult } = require('express-validator')
const { AppError } = require('../../shared/errors/AppError')

const validateOrder = [
  body('items')
    .isArray({ min: 1 })
    .withMessage('El pedido debe tener al menos un producto'),

  body('items.*.productId')
    .notEmpty()
    .withMessage('ID de producto requerido')
    .isMongoId()
    .withMessage('ID de producto inválido'),

  body('items.*.quantity')
    .isInt({ min: 1 })
    .withMessage('La cantidad debe ser al menos 1'),

  body('shippingAddress')
    .isObject()
    .withMessage('Dirección de envío requerida'),

  body('shippingAddress.street')
    .notEmpty()
    .withMessage('Calle requerida')
    .trim()
    .isLength({ max: 100 })
    .withMessage('Calle no puede exceder 100 caracteres'),

  body('shippingAddress.city')
    .notEmpty()
    .withMessage('Ciudad requerida')
    .trim()
    .isLength({ max: 50 })
    .withMessage('Ciudad no puede exceder 50 caracteres'),

  body('shippingAddress.state')
    .notEmpty()
    .withMessage('Estado requerido')
    .trim()
    .isLength({ max: 50 })
    .withMessage('Estado no puede exceder 50 caracteres'),

  body('shippingAddress.zipCode')
    .notEmpty()
    .withMessage('Código postal requerido')
    .trim()
    .matches(/^\d{5}(-\d{4})?$/)
    .withMessage('Código postal inválido'),

  body('shippingAddress.country')
    .notEmpty()
    .withMessage('País requerido')
    .trim()
    .isLength({ max: 50 })
    .withMessage('País no puede exceder 50 caracteres'),

  body('paymentMethod')
    .isIn(['credit_card', 'debit_card', 'paypal', 'bank_transfer'])
    .withMessage('Método de pago inválido'),

  (req, res, next) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      const errorMessages = errors.array().map((error) => error.msg)
      throw new AppError(errorMessages.join(', '), 400)
    }
    next()
  },
]

const validateOrderStatus = [
  body('status')
    .isIn([
      'pending',
      'confirmed',
      'processing',
      'shipped',
      'delivered',
      'cancelled',
      'refunded',
    ])
    .withMessage('Estado de pedido inválido'),

  body('trackingNumber')
    .optional()
    .trim()
    .isLength({ min: 5, max: 50 })
    .withMessage('Número de seguimiento debe tener entre 5 y 50 caracteres'),

  body('estimatedDelivery')
    .optional()
    .isISO8601()
    .withMessage('Fecha de entrega estimada inválida')
    .custom((value) => {
      const date = new Date(value)
      const now = new Date()
      if (date < now) {
        throw new Error('La fecha de entrega estimada debe ser futura')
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

module.exports = { validateOrder, validateOrderStatus }
