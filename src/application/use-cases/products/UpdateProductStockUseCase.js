const { AppError } = require('../../../shared/errors/AppError')

class UpdateProductStockUseCase {
  constructor(productRepository) {
    this.productRepository = productRepository
  }

  async execute(productId, quantity, operation = 'decrease') {
    const product = await this.productRepository.findById(productId)
    if (!product) {
      throw new AppError('Producto no encontrado', 404)
    }

    if (operation === 'decrease') {
      if (product.stock < quantity) {
        throw new AppError('Stock insuficiente', 400)
      }
      product.stock -= quantity
    } else {
      product.stock += quantity
    }

    return await this.productRepository.update(productId, {
      stock: product.stock,
    })
  }
}

module.exports = UpdateProductStockUseCase
