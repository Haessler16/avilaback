const mongoose = require('mongoose')
const logger = require('../../shared/utils/logger')

const connectDatabase = async () => {
  try {
    // URI por defecto para desarrollo con Docker
    const mongoUri =
      process.env.MONGODB_URI ||
      'mongodb://admin:password123@localhost:27017/avilaback?authSource=admin'

    logger.info(`🔗 Intentando conectar a MongoDB: ${mongoUri}`)

    const conn = await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })

    logger.info(`✅ MongoDB conectado: ${conn.connection.host}`)

    // Eventos de conexión
    mongoose.connection.on('error', (error) => {
      logger.error('❌ Error de conexión MongoDB:', error)
    })

    mongoose.connection.on('disconnected', () => {
      logger.warn('⚠️  MongoDB desconectado')
    })

    process.on('SIGINT', async () => {
      await mongoose.connection.close()
      logger.info('📴 Conexión MongoDB cerrada')
      process.exit(0)
    })
  } catch (error) {
    logger.error('❌ Error conectando a MongoDB:', error)
    process.exit(1)
  }
}

module.exports = { connectDatabase }
