const { body, validationResult } = require('express-validator')
const { AppError } = require('../../shared/errors/AppError')

const validateOrder = [
  // Validación de items
  body('items')
    .isArray({ min: 1 })
    .withMessage('El pedido debe tener al menos un producto'),

  body('items.*.productId').isMongoId().withMessage('ID de producto inválido'),

  body('items.*.quantity')
    .isInt({ min: 1 })
    .withMessage('La cantidad debe ser mayor a 0'),

  // Validación de montos
  body('subtotal')
    .isFloat({ min: 0 })
    .withMessage('El subtotal no puede ser negativo'),

  body('tax')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('El impuesto no puede ser negativo'),

  body('shipping')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('El costo de envío no puede ser negativo'),

  body('totalAmount')
    .isFloat({ min: 0 })
    .withMessage('El monto total no puede ser negativo'),

  // Validación de dirección de envío
  body('shippingAddress')
    .isObject()
    .withMessage('Dirección de envío requerida'),

  body('shippingAddress.street')
    .trim()
    .notEmpty()
    .withMessage('Calle de envío es requerida'),

  body('shippingAddress.city')
    .trim()
    .notEmpty()
    .withMessage('Ciudad de envío es requerida'),

  body('shippingAddress.state')
    .trim()
    .notEmpty()
    .withMessage('Estado de envío es requerido'),

  body('shippingAddress.zipCode')
    .trim()
    .notEmpty()
    .withMessage('Código postal de envío es requerido'),

  body('shippingAddress.country')
    .trim()
    .notEmpty()
    .withMessage('País de envío es requerido'),

  // Validación de dirección de facturación
  body('billingAddress')
    .isObject()
    .withMessage('Dirección de facturación requerida'),

  body('billingAddress.street')
    .trim()
    .notEmpty()
    .withMessage('Calle de facturación es requerida'),

  body('billingAddress.city')
    .trim()
    .notEmpty()
    .withMessage('Ciudad de facturación es requerida'),

  body('billingAddress.state')
    .trim()
    .notEmpty()
    .withMessage('Estado de facturación es requerido'),

  body('billingAddress.zipCode')
    .trim()
    .notEmpty()
    .withMessage('Código postal de facturación es requerido'),

  body('billingAddress.country')
    .trim()
    .notEmpty()
    .withMessage('País de facturación es requerido'),

  // Validación de método de pago
  body('paymentMethod')
    .isIn(['credit_card', 'debit_card', 'paypal', 'bank_transfer'])
    .withMessage('Método de pago inválido'),

  // Campos opcionales
  body('notes')
    .optional()
    .trim()
    .isString()
    .withMessage('Las notas deben ser texto'),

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
