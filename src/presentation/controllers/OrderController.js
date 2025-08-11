const {
  CreateOrderUseCase,
  GetUserOrdersUseCase,
} = require('../../application/use-cases/orders')
const OrderRepository = require('../../infrastructure/database/repositories/OrderRepository')
const ProductRepository = require('../../infrastructure/database/repositories/ProductRepository')
const UserRepository = require('../../infrastructure/database/repositories/UserRepository')
const StockService = require('../../domain/services/StockService')
const { asyncHandler } = require('../../shared/utils/asyncHandler')
const { AppError } = require('../../shared/errors/AppError')

class OrderController {
  constructor() {
    this.orderRepository = new OrderRepository()
    this.productRepository = new ProductRepository()
    this.userRepository = new UserRepository()
    this.stockService = new StockService(this.productRepository)

    this.createOrderUseCase = new CreateOrderUseCase(
      this.orderRepository,
      this.productRepository,
      this.userRepository,
      this.stockService,
    )

    this.getUserOrdersUseCase = new GetUserOrdersUseCase(this.orderRepository)
  }

  createOrder = asyncHandler(async (req, res) => {
    const orderData = req.body
    const userId = req.user.userId

    const order = await this.createOrderUseCase.execute(orderData, userId)

    res.status(201).json({
      success: true,
      message: 'Pedido creado exitosamente',
      data: { order },
    })
  })

  getUserOrders = asyncHandler(async (req, res) => {
    const userId = req.user.userId
    const options = {
      page: parseInt(req.query.page) || 1,
      limit: parseInt(req.query.limit) || 10,
      status: req.query.status,
      sortBy: req.query.sortBy || 'createdAt',
      sortOrder: req.query.sortOrder || 'desc',
    }

    const result = await this.getUserOrdersUseCase.execute(userId, options)

    res.status(200).json({
      success: true,
      data: result.data,
      pagination: result.pagination,
    })
  })

  getOrderById = asyncHandler(async (req, res) => {
    const { id } = req.params
    const userId = req.user.userId

    const order = await this.orderRepository.findById(id, {
      populate: 'items.productId userId',
    })

    if (!order) {
      throw new AppError('Pedido no encontrado', 404)
    }

    // Verificar que el usuario puede ver este pedido
    const user = await this.userRepository.findById(userId)
    if (user.role !== 'admin' && order.userId.toString() !== userId) {
      throw new AppError('No tienes permisos para ver este pedido', 403)
    }

    res.status(200).json({
      success: true,
      data: { order },
    })
  })

  updateOrderStatus = asyncHandler(async (req, res) => {
    const { id } = req.params
    const { status, trackingNumber, estimatedDelivery } = req.body
    const userId = req.user.userId

    // Solo admins pueden actualizar el estado de pedidos
    const user = await this.userRepository.findById(userId)
    if (user.role !== 'admin') {
      throw new AppError('No tienes permisos para actualizar pedidos', 403)
    }

    const updateData = { status }
    if (trackingNumber) updateData.trackingNumber = trackingNumber
    if (estimatedDelivery)
      updateData.estimatedDelivery = new Date(estimatedDelivery)

    const order = await this.orderRepository.updateStatus(id, status)

    if (!order) {
      throw new AppError('Pedido no encontrado', 404)
    }

    res.status(200).json({
      success: true,
      message: 'Estado del pedido actualizado exitosamente',
      data: { order },
    })
  })

  cancelOrder = asyncHandler(async (req, res) => {
    const { id } = req.params
    const { reason } = req.body
    const userId = req.user.userId

    const order = await this.orderRepository.findById(id)

    if (!order) {
      throw new AppError('Pedido no encontrado', 404)
    }

    // Verificar permisos
    const user = await this.userRepository.findById(userId)
    if (user.role !== 'admin' && order.userId.toString() !== userId) {
      throw new AppError('No tienes permisos para cancelar este pedido', 403)
    }

    // Verificar si se puede cancelar
    if (!['pending', 'confirmed'].includes(order.status)) {
      throw new AppError('Este pedido no se puede cancelar', 400)
    }

    // Restaurar stock
    for (const item of order.items) {
      await this.stockService.restoreStock(item.productId, item.quantity)
    }

    // Actualizar pedido
    const updatedOrder = await this.orderRepository.update(id, {
      status: 'cancelled',
      cancelledAt: new Date(),
      cancellationReason: reason || 'Cancelado por el usuario',
    })

    res.status(200).json({
      success: true,
      message: 'Pedido cancelado exitosamente',
      data: { order: updatedOrder },
    })
  })

  getAllOrders = asyncHandler(async (req, res) => {
    const userId = req.user.userId

    // Solo admins pueden ver todos los pedidos
    const user = await this.userRepository.findById(userId)
    if (user.role !== 'admin') {
      throw new AppError('No tienes permisos para ver todos los pedidos', 403)
    }

    const options = {
      page: parseInt(req.query.page) || 1,
      limit: parseInt(req.query.limit) || 20,
      sort: { createdAt: -1 },
      populate: 'userId',
    }

    const filter = {}
    if (req.query.status) filter.status = req.query.status
    if (req.query.paymentStatus) filter.paymentStatus = req.query.paymentStatus

    const result = await this.orderRepository.findWithPagination(
      filter,
      options,
    )

    res.status(200).json({
      success: true,
      data: result.data,
      pagination: result.pagination,
    })
  })
}

module.exports = OrderController
