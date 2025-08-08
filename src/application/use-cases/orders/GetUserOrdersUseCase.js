class GetUserOrdersUseCase {
  constructor(orderRepository) {
    this.orderRepository = orderRepository
  }

  async execute(userId, options = {}) {
    const {
      page = 1,
      limit = 10,
      status,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = options

    const query = { userId }
    if (status) query.status = status

    const result = await this.orderRepository.findWithPagination(query, {
      page,
      limit,
      sort: { [sortBy]: sortOrder === 'desc' ? -1 : 1 },
      populate: 'items.productId',
    })

    return result
  }
}

module.exports = GetUserOrdersUseCase
