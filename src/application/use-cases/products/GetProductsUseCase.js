class GetProductsUseCase {
  constructor(productRepository) {
    this.productRepository = productRepository
  }

  async execute(filters = {}) {
    const {
      page = 1,
      limit = 20,
      category,
      minPrice,
      maxPrice,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      isActive = true,
    } = filters

    const query = { isActive }

    // Filtros
    if (category) query.category = category
    if (minPrice || maxPrice) {
      query.price = {}
      if (minPrice) query.price.$gte = minPrice
      if (maxPrice) query.price.$lte = maxPrice
    }

    // Búsqueda de texto
    if (search) {
      query.$text = { $search: search }
    }

    const result = await this.productRepository.findWithPagination(query, {
      page,
      limit,
      sort: { [sortBy]: sortOrder === 'desc' ? -1 : 1 },
    })

    return result
  }
}

module.exports = GetProductsUseCase
