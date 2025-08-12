const express = require('express')
const OrderController = require('../controllers/OrderController')
const {
  validateOrder,
  validateOrderStatus,
} = require('../validators/orderValidators')
const {
  authenticate,
  authorize,
} = require('../../infrastructure/middleware/auth')

const router = express.Router()
const orderController = new OrderController()

// Todas las rutas requieren autenticación
router.use(authenticate)

/**
 * @swagger
 * components:
 *   schemas:
 *     Address:
 *       type: object
 *       required: [street, city, state, zipCode, country]
 *       properties:
 *         street: { type: string, example: "123 Main St" }
 *         city: { type: string, example: "Los Angeles" }
 *         state: { type: string, example: "CA" }
 *         zipCode: { type: string, example: "90001" }
 *         country: { type: string, example: "USA" }
 *         isDefault: { type: boolean, example: true }
 *     OrderItem:
 *       type: object
 *       required: [productId, quantity]
 *       properties:
 *         productId: { type: string, example: "64f5a53d9d312a1f34a68b21" }
 *         quantity: { type: integer, minimum: 1, example: 2 }
 *     Order:
 *       type: object
 *       required: [items, shippingAddress, paymentMethod, subtotal, totalAmount]
 *       properties:
 *         items: { type: array, items: { $ref: '#/components/schemas/OrderItem' } }
 *         shippingAddress: { $ref: '#/components/schemas/Address' }
 *         billingAddress: { $ref: '#/components/schemas/Address' }
 *         paymentMethod: { type: string, enum: [credit_card, debit_card, paypal, bank_transfer], example: "credit_card" }
 *         subtotal: { type: number, format: float, minimum: 0, example: 79.98 }
 *         tax: { type: number, format: float, minimum: 0, example: 6.40 }
 *         shipping: { type: number, format: float, minimum: 0, example: 5.00 }
 *         totalAmount: { type: number, format: float, minimum: 0, example: 91.38 }
 *         notes: { type: string, example: "Please deliver in the morning" }
 *   responses:
 *     OrderSuccess:
 *       description: Operación exitosa
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               success: { type: boolean, example: true }
 *               message: { type: string }
 *               data: { type: object }
 *     OrderError:
 *       description: Error en la operación
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               success: { type: boolean, example: false }
 *               error: { type: string }
 *   parameters:
 *     orderId:
 *       in: path
 *       name: id
 *       required: true
 *       schema:
 *         type: string
 *       description: ID del pedido
 *     pagination:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     orderStatus:
 *       in: query
 *       name: status
 *       schema:
 *         type: string
 *         enum: [pending, confirmed, shipped, delivered, cancelled]
 *
 * /api/orders:
 *   post:
 *     summary: Crear nuevo pedido
 *     description: Crea un nuevo pedido con los productos seleccionados y la dirección de envío
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Order'
 *           example:
 *             items:
 *               - productId: "64f5a53d9d312a1f34a68b21"
 *                 quantity: 2
 *               - productId: "64f5a53d9d312a1f34a68b22"
 *                 quantity: 1
 *             shippingAddress:
 *               street: "123 Main St"
 *               city: "Los Angeles"
 *               state: "CA"
 *               zipCode: "90001"
 *               country: "USA"
 *             billingAddress:
 *               street: "123 Main St"
 *               city: "Los Angeles"
 *               state: "CA"
 *               zipCode: "90001"
 *               country: "USA"
 *             paymentMethod: "credit_card"
 *             subtotal: 79.98
 *             tax: 6.40
 *             shipping: 5.00
 *             totalAmount: 91.38
 *             notes: "Please deliver in the morning"
 *     responses:
 *       201:
 *         description: Pedido creado exitosamente
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: "Pedido creado exitosamente"
 *               data:
 *                 order:
 *                   _id: "64f5a53d9d312a1f34a68b23"
 *                   userId: "64f5a53d9d312a1f34a68b20"
 *                   items:
 *                     - productId: "64f5a53d9d312a1f34a68b21"
 *                       quantity: 2
 *                       price: 29.99
 *                       name: "Producto 1"
 *                     - productId: "64f5a53d9d312a1f34a68b22"
 *                       quantity: 1
 *                       price: 19.99
 *                       name: "Producto 2"
 *                   shippingAddress:
 *                     street: "123 Main St"
 *                     city: "Los Angeles"
 *                     state: "CA"
 *                     zipCode: "90001"
 *                     country: "USA"
 *                   status: "pending"
 *                   paymentMethod: "credit_card"
 *                   totalAmount: 79.97
 *                   createdAt: "2025-08-11T19:30:00.000Z"
 *       400:
 *         description: Datos inválidos o productos no disponibles
 *       401:
 *         description: No autorizado
 *       404:
 *         description: Producto no encontrado
 */
router.post('/', validateOrder, orderController.createOrder)
/**
 * @swagger
 * /api/orders:
 *   get:
 *     summary: Obtener pedidos del usuario
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/pagination'
 *       - $ref: '#/components/parameters/orderStatus'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/OrderSuccess'
 *       401:
 *         $ref: '#/components/responses/OrderError'
 */
router.get('/', orderController.getUserOrders)

/**
 * @swagger
 * /api/orders/{id}:
 *   get:
 *     summary: Obtener detalles de un pedido
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/orderId'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/OrderSuccess'
 *       401:
 *         $ref: '#/components/responses/OrderError'
 *       404:
 *         $ref: '#/components/responses/OrderError'
 */
router.get('/:id', orderController.getOrderById)

/**
 * @swagger
 * /api/orders/{id}/cancel:
 *   patch:
 *     summary: Cancelar un pedido
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/orderId'
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               reason: { type: string, example: "Cambio de opinión sobre el producto" }
 *     responses:
 *       200:
 *         $ref: '#/components/responses/OrderSuccess'
 *       401:
 *         $ref: '#/components/responses/OrderError'
 *       404:
 *         $ref: '#/components/responses/OrderError'
 */
router.patch('/:id/cancel', orderController.cancelOrder)

// Rutas de administración
/**
 * @swagger
 * /api/orders/admin/all:
 *   get:
 *     summary: Obtener todos los pedidos (Admin)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/pagination'
 *       - $ref: '#/components/parameters/orderStatus'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/OrderSuccess'
 *       401:
 *         $ref: '#/components/responses/OrderError'
 *       403:
 *         $ref: '#/components/responses/OrderError'
 */
router.get('/admin/all', authorize(['admin']), orderController.getAllOrders)

/**
 * @swagger
 * /api/orders/{id}/status:
 *   patch:
 *     summary: Actualizar estado del pedido (Admin)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/orderId'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [status]
 *             properties:
 *               status: { type: string, enum: [confirmed, shipped, delivered] }
 *               trackingNumber: { type: string }
 *               estimatedDelivery: { type: string, format: date-time }
 *           example:
 *             status: "shipped"
 *             trackingNumber: "1Z999AA1234567890"
 *             estimatedDelivery: "2025-08-15T14:00:00Z"
 *     responses:
 *       200:
 *         $ref: '#/components/responses/OrderSuccess'
 *       401:
 *         $ref: '#/components/responses/OrderError'
 *       403:
 *         $ref: '#/components/responses/OrderError'
 *       404:
 *         $ref: '#/components/responses/OrderError'
 */
router.patch(
  '/:id/status',
  authorize(['admin']),
  validateOrderStatus,
  orderController.updateOrderStatus,
)

module.exports = router
