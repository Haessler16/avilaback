const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const compression = require('compression')
const rateLimit = require('express-rate-limit')
const morgan = require('morgan')
const cookieParser = require('cookie-parser')
const swaggerUi = require('swagger-ui-express')
const swaggerSpec = require('./infrastructure/config/swagger')

// Importar rutas
const userRoutes = require('./presentation/routes/userRoutes')
const authRoutes = require('./presentation/routes/authRoutes')
const orderRoutes = require('./presentation/routes/orderRoutes')
const productRoutes = require('./presentation/routes/productRoutes')

// Middlewares personalizados
const { errorHandler } = require('./infrastructure/middleware/errorHandler')
const { notFound } = require('./infrastructure/middleware/notFound')
const { requestLogger } = require('./infrastructure/middleware/requestLogger')

const app = express()

// Middlewares de seguridad
app.use(helmet())
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  }),
)

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // máximo 100 requests por IP
  message: 'Demasiadas peticiones desde esta IP',
})
app.use(limiter)

// Middlewares generales
app.use(compression())
app.use(morgan('combined'))
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

// Middleware de logging personalizado
app.use(requestLogger)

// Documentación API
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))

// Rutas de la API
app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/products', productRoutes)

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  })
})

// Servir archivos estáticos
app.use('/uploads', express.static('uploads'))

// Middleware de manejo de errores
app.use(notFound)
const { handleMulterError } = require('./infrastructure/middleware/upload')
app.use(handleMulterError)
app.use(errorHandler)

module.exports = app
