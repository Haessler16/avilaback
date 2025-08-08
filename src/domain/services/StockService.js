const { AppError } = require('../../shared/errors/AppError')

class StockService {
  constructor(productRepository) {
    this.productRepository = productRepository
  }

  async checkAvailability(productId, quantity) {
    const product = await this.productRepository.findById(productId)

    if (!product) {
      throw new AppError('Producto no encontrado', 404)
    }

    if (!product.isActive) {
      throw new AppError('Producto no disponible', 400)
    }

    if (product.stock < quantity) {
      throw new AppError(
        `Stock insuficiente. Disponible: ${product.stock}`,
        400,
      )
    }

    return true
  }

  async reduceStock(productId, quantity) {
    await this.checkAvailability(productId, quantity)

    return await this.productRepository.updateStock(productId, -quantity)
  }

  async restoreStock(productId, quantity) {
    return await this.productRepository.updateStock(productId, quantity)
  }

  async reserveStock(items) {
    const reservations = []

    try {
      for (const item of items) {
        await this.checkAvailability(item.productId, item.quantity)
        const updated = await this.reduceStock(item.productId, item.quantity)
        reservations.push({
          productId: item.productId,
          quantity: item.quantity,
          reserved: true,
        })
      }

      return reservations
    } catch (error) {
      // Revertir reservaciones en caso de error
      for (const reservation of reservations) {
        await this.restoreStock(reservation.productId, reservation.quantity)
      }
      throw error
    }
  }
}

module.exports = StockService
