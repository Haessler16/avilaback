class Order {
  constructor({
    id,
    userId,
    items,
    totalAmount,
    status,
    shippingAddress,
    createdAt,
  }) {
    this.id = id
    this.userId = userId
    this.items = items || [] // [{ productId, quantity, price }]
    this.totalAmount = totalAmount || 0
    this.status = status || 'pending' // pending, confirmed, shipped, delivered, cancelled
    this.shippingAddress = shippingAddress
    this.createdAt = createdAt || new Date()
  }

  calculateTotal() {
    this.totalAmount = this.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    )
  }

  canBeCancelled() {
    return ['pending', 'confirmed'].includes(this.status)
  }
}

module.exports = Order
