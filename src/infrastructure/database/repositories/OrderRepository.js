const BaseRepository = require('./BaseRepository')
const OrderModel = require('../models/OrderModel')

class OrderRepository extends BaseRepository {
  constructor() {
    super(OrderModel)
  }

  async findByUserId(userId, options = {}) {
    return await this.findWithPagination({ userId }, options)
  }

  async findByOrderNumber(orderNumber) {
    return await this.findOne({ orderNumber })
  }

  async updateStatus(orderId, status) {
    const updateData = { status }

    if (status === 'delivered') {
      updateData.deliveredAt = new Date()
    } else if (status === 'cancelled') {
      updateData.cancelledAt = new Date()
    }

    return await this.update(orderId, updateData)
  }
}

module.exports = OrderRepository
