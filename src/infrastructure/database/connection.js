const mongoose = require('mongoose')
const logger = require('../../shared/utils/logger')

const connectDatabase = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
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
