const mongoose = require('mongoose')

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Nombre del producto es requerido'],
      trim: true,
      maxlength: [200, 'Nombre no puede exceder 200 caracteres'],
    },
    description: {
      type: String,
      required: [true, 'Descripción es requerida'],
      maxlength: [2000, 'Descripción no puede exceder 2000 caracteres'],
    },
    price: {
      type: Number,
      required: [true, 'Precio es requerido'],
      min: [0, 'El precio no puede ser negativo'],
    },
    category: {
      type: String,
      required: [true, 'Categoría es requerida'],
      enum: [
        'electronics',
        'clothing',
        'books',
        'home',
        'sports',
        'beauty',
        'other',
      ],
    },
    subcategory: {
      type: String,
      trim: true,
    },
    brand: {
      type: String,
      trim: true,
    },
    stock: {
      type: Number,
      required: [true, 'Stock es requerido'],
      min: [0, 'Stock no puede ser negativo'],
      default: 0,
    },
    images: [
      {
        url: { type: String, required: true },
        alt: { type: String },
        isPrimary: { type: Boolean, default: false },
      },
    ],
    specifications: {
      type: Map,
      of: String,
    },
    dimensions: {
      weight: Number,
      length: Number,
      width: Number,
      height: Number,
      unit: { type: String, enum: ['cm', 'inch'], default: 'cm' },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    vendorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    averageRating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
    tags: [String],
    seoUrl: {
      type: String,
      unique: true,
      sparse: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
)

// Índices para búsqueda y rendimiento
productSchema.index({ name: 'text', description: 'text', tags: 'text' })
productSchema.index({ category: 1, subcategory: 1 })
productSchema.index({ price: 1 })
productSchema.index({ averageRating: -1 })
productSchema.index({ createdAt: -1 })
productSchema.index({ vendorId: 1 })
productSchema.index({ isActive: 1, stock: 1 })

// Virtual para disponibilidad
productSchema.virtual('isAvailable').get(function () {
  return this.isActive && this.stock > 0
})

// Middleware para generar SEO URL
productSchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.seoUrl = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
  }
  next()
})

module.exports = mongoose.model('Product', productSchema)
