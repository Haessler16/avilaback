const { AppError } = require('../../shared/errors/AppError')

const errorHandler = (err, req, res, next) => {
  let error = { ...err }
  error.message = err.message

  // Log error
  console.error(err)

  // Mongoose bad ObjectId
  if (err.name === 'CastError') {
    const message = 'Recurso no encontrado'
    error = new AppError(message, 404)
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    const message = 'Valor duplicado ingresado'
    error = new AppError(message, 400)
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const errors = {}
    Object.keys(err.errors).forEach((key) => {
      errors[key] = {
        message: err.errors[key].message,
        value: err.errors[key].value,
        type: err.errors[key].kind,
      }
    })
    error = new AppError('Error de validación', 400)
    error.validationErrors = errors
  }

  res.status(error.statusCode || 500).json({
    success: false,
    error: error.message || 'Error del servidor',
    ...(error.validationErrors && { validationErrors: error.validationErrors }),
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  })
}

module.exports = { errorHandler }
