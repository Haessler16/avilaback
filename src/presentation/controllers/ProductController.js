const {
  CreateProductUseCase,
  GetProductsUseCase,
  UpdateProductStockUseCase,
} = require('../../application/use-cases/products')
const ProductRepository = require('../../infrastructure/database/repositories/ProductRepository')
const UserRepository = require('../../infrastructure/database/repositories/UserRepository')
const { asyncHandler } = require('../../shared/utils/asyncHandler')
const { AppError } = require('../../shared/errors/AppError')

class ProductController {
  constructor() {
    this.productRepository = new ProductRepository()
    this.userRepository = new UserRepository()

    this.createProductUseCase = new CreateProductUseCase(
      this.productRepository,
      this.userRepository,
    )

    this.getProductsUseCase = new GetProductsUseCase(this.productRepository)
    this.updateStockUseCase = new UpdateProductStockUseCase(
      this.productRepository,
    )
  }

  createProduct = asyncHandler(async (req, res) => {
    const productData = req.body
    const vendorId = req.user.userId

    const product = await this.createProductUseCase.execute(
      productData,
      vendorId,
    )

    res.status(201).json({
      success: true,
      message: 'Producto creado exitosamente',
      data: { product },
    })
  })

  getProducts = asyncHandler(async (req, res) => {
    const filters = {
      page: parseInt(req.query.page) || 1,
      limit: parseInt(req.query.limit) || 20,
      category: req.query.category,
      minPrice: req.query.minPrice ? parseFloat(req.query.minPrice) : undefined,
      maxPrice: req.query.maxPrice ? parseFloat(req.query.maxPrice) : undefined,
      search: req.query.search,
      sortBy: req.query.sortBy || 'createdAt',
      sortOrder: req.query.sortOrder || 'desc',
    }

    const result = await this.getProductsUseCase.execute(filters)

    res.status(200).json({
      success: true,
      data: result.data,
      pagination: result.pagination,
    })
  })

  getProductById = asyncHandler(async (req, res) => {
    const { id } = req.params

    const product = await this.productRepository.findById(id, {
      populate: 'vendorId',
    })

    if (!product) {
      throw new AppError('Producto no encontrado', 404)
    }

    res.status(200).json({
      success: true,
      data: { product },
    })
  })

  updateProduct = asyncHandler(async (req, res) => {
    const { id } = req.params
    const updateData = req.body
    const userId = req.user.userId

    // Verificar que el producto existe
    const product = await this.productRepository.findById(id)
    if (!product) {
      throw new AppError('Producto no encontrado', 404)
    }

    // Verificar permisos (solo el customer o admin puede actualizar)
    const user = await this.userRepository.findById(userId)
    if (user.role !== 'admin' && product.vendorId.toString() !== userId) {
      throw new AppError(
        'No tienes permisos para actualizar este producto',
        403,
      )
    }

    const updatedProduct = await this.productRepository.update(id, updateData)

    res.status(200).json({
      success: true,
      message: 'Producto actualizado exitosamente',
      data: { product: updatedProduct },
    })
  })

  deleteProduct = asyncHandler(async (req, res) => {
    const { id } = req.params
    const userId = req.user.userId

    // Verificar que el producto existe
    const product = await this.productRepository.findById(id)
    if (!product) {
      throw new AppError('Producto no encontrado', 404)
    }

    // Verificar permisos
    const user = await this.userRepository.findById(userId)
    if (user.role !== 'admin' && product.vendorId.toString() !== userId) {
      throw new AppError('No tienes permisos para eliminar este producto', 403)
    }

    // Soft delete - marcar como inactivo
    await this.productRepository.update(id, { isActive: false })

    res.status(200).json({
      success: true,
      message: 'Producto eliminado exitosamente',
    })
  })

  getProductsByCategory = asyncHandler(async (req, res) => {
    const { category } = req.params
    const options = {
      page: parseInt(req.query.page) || 1,
      limit: parseInt(req.query.limit) || 20,
      sort: { createdAt: -1 },
    }

    const result = await this.productRepository.findByCategory(
      category,
      options,
    )

    res.status(200).json({
      success: true,
      data: result.data,
      pagination: result.pagination,
    })
  })

  searchProducts = asyncHandler(async (req, res) => {
    const { q } = req.query

    if (!q) {
      throw new AppError('Término de búsqueda requerido', 400)
    }

    const options = {
      page: parseInt(req.query.page) || 1,
      limit: parseInt(req.query.limit) || 20,
    }

    const result = await this.productRepository.searchProducts(q, options)

    res.status(200).json({
      success: true,
      data: result.data,
      pagination: result.pagination,
    })
  })
}

module.exports = ProductController
