const { AppError } = require('../../shared/errors/AppError')

const notFound = (req, res, next) => {
  next(new AppError(`No se encontró ${req.originalUrl} en este servidor`, 404))
}

module.exports = { notFound }
