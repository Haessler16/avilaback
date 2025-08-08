const { body, validationResult } = require('express-validator')
const { AppError } = require('../../shared/errors/AppError')

const validateOrder = [
  body('items')
    .isArray({ min: 1 })
    .withMessage('El pedido debe tener al menos un producto'),

  body('items.*.productId').isMongoId().withMessage('ID de producto inválido'),

  body('items.*.quantity')
    .isInt({ min: 1 })
    .withMessage('La cantidad debe ser mayor a 0'),

  body('shippingAddress')
    .isObject()
    .withMessage('Dirección de envío requerida'),

  body('shippingAddress.street')
    .trim()
    .notEmpty()
    .withMessage('Calle es requerida'),

  body('shippingAddress.city')
    .trim()
    .notEmpty()
    .withMessage('Ciudad es requerida'),

  body('shippingAddress.state')
    .trim()
    .notEmpty()
    .withMessage('Estado es requerido'),

  body('shippingAddress.zipCode')
    .trim()
    .notEmpty()
    .withMessage('Código postal es requerido'),

  body('shippingAddress.country')
    .trim()
    .notEmpty()
    .withMessage('País es requerido'),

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
    ])
    .withMessage('Estado de pedido inválido'),

  body('trackingNumber')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Número de seguimiento inválido'),

  body('estimatedDelivery')
    .optional()
    .isISO8601()
    .withMessage('Fecha de entrega estimada inválida'),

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
