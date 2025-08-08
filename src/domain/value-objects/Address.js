class Address {
  constructor({ street, city, state, zipCode, country }) {
    this.street = street
    this.city = city
    this.state = state
    this.zipCode = zipCode
    this.country = country
  }

  toString() {
    return `${this.street}, ${this.city}, ${this.state} ${this.zipCode}, ${this.country}`
  }
}

module.exports = Address
