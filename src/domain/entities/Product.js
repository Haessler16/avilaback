class Product {
  constructor({
    id,
    name,
    description,
    price,
    category,
    stock,
    images,
    isActive,
    vendorId,
  }) {
    this.id = id
    this.name = name
    this.description = description
    this.price = price
    this.category = category
    this.stock = stock || 0
    this.images = images || []
    this.isActive = isActive !== undefined ? isActive : true
    this.vendorId = vendorId
  }

  isAvailable() {
    return this.isActive && this.stock > 0
  }

  hasStock(quantity) {
    return this.stock >= quantity
  }

  reduceStock(quantity) {
    this.stock -= quantity
  }
}

module.exports = Product
