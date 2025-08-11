const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const addressSchema = new mongoose.Schema({
  street: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  zipCode: { type: String, required: true },
  country: { type: String, required: true, default: 'USA' },
  isDefault: { type: Boolean, default: false },
})

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, 'Email es requerido'],
      unique: true,
      lowercase: true,
      match: [
        /^\\w+([.-]?\\w+)*@\\w+([.-]?\\w+)*(\\.\\w{2,3})+$/,
        'Email inválido',
      ],
    },
    name: {
      type: String,
      required: [true, 'Nombre es requerido'],
      trim: true,
      maxlength: [100, 'Nombre no puede exceder 100 caracteres'],
    },
    password: {
      type: String,
      required: [true, 'Contraseña es requerida'],
      minlength: [8, 'Contraseña debe tener al menos 8 caracteres'],
      select: false,
    },
    role: {
      type: String,
      enum: ['customer', 'admin', 'vendor'],
      default: 'customer',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    addresses: [addressSchema],
    phone: {
      type: String,
      match: [/^\\+?[\\d\\s\\-\\(\\)]{10,}$/, 'Número de teléfono inválido'],
    },
    emailVerified: {
      type: Boolean,
      default: false,
    },
    lastLogin: Date,
    refreshTokens: [
      {
        token: String,
        createdAt: { type: Date, default: Date.now },
        expiresAt: Date,
      },
    ],
  },
  {
    timestamps: true,
    toJSON: {
      transform: function (doc, ret) {
        delete ret.password
        delete ret.refreshTokens
        delete ret.__v
        return ret
      },
    },
  },
)

// Índices (email ya tiene índice único automático)
userSchema.index({ role: 1 })
userSchema.index({ createdAt: -1 })

// Middlewares
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next()
  const salt = await bcrypt.genSalt(12)
  this.password = await bcrypt.hash(this.password, salt)
  next()
})

userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password)
}

module.exports = mongoose.model('User', userSchema)
