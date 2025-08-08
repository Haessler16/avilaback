const jwt = require('jsonwebtoken')
const { UserRepository } = require('../database/repositories')
const { AppError } = require('../../shared/errors/AppError')
const { asyncHandler } = require('../../shared/utils/asyncHandler')

const userRepository = new UserRepository()

const authenticate = asyncHandler(async (req, res, next) => {
  let token

  // Obtener token del header Authorization
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1]
  }

  if (!token) {
    throw new AppError('Token de acceso requerido', 401)
  }

  try {
    // Verificar token
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    // Verificar que el usuario aún existe
    const user = await userRepository.findById(decoded.userId)
    if (!user || !user.isActive) {
      throw new AppError('El usuario ya no existe o está inactivo', 401)
    }

    req.user = {
      userId: user._id,
      email: user.email,
      role: user.role,
      name: user.name,
    }

    next()
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      throw new AppError('Token inválido', 401)
    } else if (error.name === 'TokenExpiredError') {
      throw new AppError('Token expirado', 401)
    }
    throw error
  }
})

const authorize = (roles = []) => {
  return (req, res, next) => {
    if (!req.user) {
      throw new AppError('Usuario no autenticado', 401)
    }

    if (!roles.includes(req.user.role)) {
      throw new AppError('No tienes permisos para acceder a este recurso', 403)
    }

    next()
  }
}

module.exports = { authenticate, authorize }
