const { AppError } = require('../../../shared/errors/AppError')

class CreateProductUseCase {
  constructor(productRepository, userRepository) {
    this.productRepository = productRepository
    this.userRepository = userRepository
  }

  async execute(productData, vendorId) {
    // Verificar que el vendedor existe y tiene permisos
    const vendor = await this.userRepository.findById(vendorId)

    if (!vendor || !['admin', 'customer'].includes(vendor.role)) {
      throw new AppError('No tienes permisos para crear productos', 403)
    }

    // Crear el producto
    const product = await this.productRepository.create({
      ...productData,
      vendorId,
    })

    return product
  }
}

module.exports = CreateProductUseCase
