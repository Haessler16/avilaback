require('dotenv').config()

// Variables de entorno por defecto para desarrollo
process.env.JWT_SECRET =
  process.env.JWT_SECRET || 'dev-jwt-secret-key-change-in-production'
process.env.JWT_REFRESH_SECRET =
  process.env.JWT_REFRESH_SECRET ||
  'dev-refresh-secret-key-change-in-production'
process.env.NODE_ENV = process.env.NODE_ENV || 'development'

const app = require('./src/app')
const { connectDatabase } = require('./src/infrastructure/database/connection')
const logger = require('./src/shared/utils/logger')

const PORT = process.env.PORT || 3001

async function startServer() {
  try {
    await connectDatabase()

    app.listen(PORT, () => {
      logger.info(`🚀 Servidor ejecutándose en puerto http://localhost:${PORT}`)
      logger.info(`📱 Entorno: ${process.env.NODE_ENV}`)
      logger.info(`📝 Documentación API: http://localhost:${PORT}/api-docs`)
    })
  } catch (error) {
    logger.error('❌ Error al iniciar el servidor:', error)
    process.exit(1)
  }
}

startServer()

// Manejo de errores no capturados
process.on('uncaughtException', (error) => {
  logger.error('Uncaught Exception:', error)
  process.exit(1)
})

process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection at:', promise, 'reason:', reason)
  process.exit(1)
})
