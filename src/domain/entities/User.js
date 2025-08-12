class User {
  constructor({ id, email, name, password, role, isActive, addresses }) {
    this.id = id
    this.email = email
    this.name = name
    this.password = password
    this.role = role || 'customer' // customer, admin, vendor
    this.isActive = isActive !== undefined ? isActive : true
    this.addresses = addresses || []
  }

  isAdmin() {
    return this.role === 'admin'
  }

  isCustomer() {
    return this.role === 'customer'
  }

  canManageProducts() {
    return ['admin', 'customer'].includes(this.role)
  }
}

module.exports = User
