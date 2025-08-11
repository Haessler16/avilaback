const swaggerJsdoc = require('swagger-jsdoc')

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'AvilaTek API',
      version: '1.0.0',
      description: 'Documentación de la API de AvilaTek',
      contact: {
        name: 'AvilaTek Support',
        email: 'support@avilatek.com',
      },
    },
    servers: [
      {
        url: process.env.API_URL || 'http://localhost:3000',
        description: 'Servidor de desarrollo',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
        cookieAuth: {
          type: 'apiKey',
          in: 'cookie',
          name: 'token',
        },
      },
    },
  },
  // Patrones de archivos que contienen anotaciones de Swagger
  apis: [
    './src/presentation/routes/*.js',
    './src/domain/entities/*.js',
    './src/application/use-cases/**/*.js',
  ],
}

const swaggerSpec = swaggerJsdoc(options)

module.exports = swaggerSpec
