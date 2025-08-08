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
 * /api/orders:
 *   post:
 *     summary: Crear nuevo pedido
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - items
 *               - shippingAddress
 *               - paymentMethod
 *             properties:
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     productId:
 *                       type: string
 *                     quantity:
 *                       type: integer
 *     responses:
 *       201:
 *         description: Pedido creado exitosamente
 */
router.post('/', validateOrder, orderController.createOrder)
router.get('/', orderController.getUserOrders)
router.get('/:id', orderController.getOrderById)
router.patch('/:id/cancel', orderController.cancelOrder)

// Rutas de administración
router.get('/admin/all', authorize(['admin']), orderController.getAllOrders)
router.patch(
  '/:id/status',
  authorize(['admin']),
  validateOrderStatus,
  orderController.updateOrderStatus,
)

module.exports = router
