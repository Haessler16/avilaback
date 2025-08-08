const { AppError } = require('../../../shared/errors/AppError')

class CreateOrderUseCase {
  constructor(
    orderRepository,
    productRepository,
    userRepository,
    stockService,
  ) {
    this.orderRepository = orderRepository
    this.productRepository = productRepository
    this.userRepository = userRepository
    this.stockService = stockService
  }

  async execute(orderData, userId) {
    const { items, shippingAddress, billingAddress, paymentMethod } = orderData

    // Verificar que el usuario existe
    const user = await this.userRepository.findById(userId)
    if (!user) {
      throw new AppError('Usuario no encontrado', 404)
    }

    // Validar y procesar items
    const processedItems = []
    let subtotal = 0

    for (const item of items) {
      const product = await this.productRepository.findById(item.productId)

      if (!product || !product.isActive) {
        throw new AppError(`Producto ${item.productId} no disponible`, 400)
      }

      if (product.stock < item.quantity) {
        throw new AppError(`Stock insuficiente para ${product.name}`, 400)
      }

      const totalPrice = product.price * item.quantity
      processedItems.push({
        productId: product._id,
        productName: product.name,
        quantity: item.quantity,
        unitPrice: product.price,
        totalPrice,
      })

      subtotal += totalPrice
    }

    // Calcular totales
    const tax = subtotal * 0.08 // 8% tax
    const shipping = subtotal > 100 ? 0 : 10 // Free shipping over $100
    const totalAmount = subtotal + tax + shipping

    // Crear la orden
    const order = await this.orderRepository.create({
      userId,
      items: processedItems,
      subtotal,
      tax,
      shipping,
      totalAmount,
      shippingAddress,
      billingAddress,
      paymentMethod,
    })

    // Reducir stock de productos
    try {
      for (const item of items) {
        await this.stockService.reduceStock(item.productId, item.quantity)
      }
    } catch (error) {
      // Revertir la creación de la orden si falla la actualización de stock
      await this.orderRepository.delete(order._id)
      throw new AppError('Error procesando el pedido', 500)
    }

    return order
  }
}

module.exports = CreateOrderUseCase
