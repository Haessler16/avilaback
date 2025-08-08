const BaseRepository = require('./BaseRepository')
const ProductModel = require('../models/ProductModel')

class ProductRepository extends BaseRepository {
  constructor() {
    super(ProductModel)
  }

  async findByCategory(category, options = {}) {
    return await this.findWithPagination({ category, isActive: true }, options)
  }

  async searchProducts(searchTerm, options = {}) {
    return await this.findWithPagination(
      {
        $text: { $search: searchTerm },
        isActive: true,
      },
      {
        ...options,
        sort: { score: { $meta: 'textScore' }, ...options.sort },
      },
    )
  }

  async updateStock(productId, quantity) {
    return await this.model.findByIdAndUpdate(
      productId,
      { $inc: { stock: quantity } },
      { new: true },
    )
  }
}

module.exports = ProductRepository
