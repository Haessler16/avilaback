const rateLimit = require('express-rate-limit')
const { AppError } = require('../../shared/errors/AppError')

// Rate limiting para autenticación
const rateLimitAuth = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 5, // máximo 5 intentos
  message: {
    success: false,
    error: 'Demasiados intentos de login. Intenta de nuevo en 15 minutos.',
  },
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    throw new AppError('Demasiados intentos de login', 429)
  },
})

// Rate limiting para API general
const rateLimitAPI = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // máximo 100 requests por IP
  message: {
    success: false,
    error: 'Demasiadas peticiones desde esta IP',
  },
})

// Rate limiting para creación de recursos
const rateLimitCreate = rateLimit({
  windowMs: 60 * 1000, // 1 minuto
  max: 10, // máximo 10 creaciones por minuto
  message: {
    success: false,
    error: 'Demasiadas creaciones. Intenta de nuevo en 1 minuto.',
  },
})

module.exports = {
  rateLimitAuth,
  rateLimitAPI,
  rateLimitCreate,
}
