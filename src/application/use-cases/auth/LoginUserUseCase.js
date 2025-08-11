const jwt = require('jsonwebtoken')
const { AppError } = require('../../../shared/errors/AppError')

class LoginUserUseCase {
  constructor(userRepository) {
    this.userRepository = userRepository
  }

  async execute({ email, password }) {
    // Buscar usuario por email (incluir password)
    const user = await this.userRepository.findByEmail(email, {
      includePassword: true,
    })

    if (!user || !user.isActive) {
      throw new AppError('Credenciales inválidas', 401)
    }

    // Verificar contraseña
    const isValidPassword = await user.comparePassword(password)
    if (!isValidPassword) {
      throw new AppError('Credenciales inválidas', 401)
    }

    // Generar tokens
    const accessToken = this.generateAccessToken(user)
    const refreshToken = this.generateRefreshToken(user)

    // Guardar refresh token
    await this.userRepository.addRefreshToken(user._id, refreshToken)

    // Actualizar último login
    await this.userRepository.updateLastLogin(user._id)

    return {
      user: user.toJSON(),
      tokens: {
        accessToken,
        refreshToken,
      },
    }
  }

  async refreshTokens(refreshToken) {
    try {
      const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET)
      const user = await this.userRepository.findById(decoded.userId)

      if (!user || !user.isActive) {
        throw new AppError('Usuario no encontrado o inactivo', 401)
      }

      // Verificar si el token está en la lista de tokens válidos
      const tokenExists = user.refreshTokens.some(
        (t) => t.token === refreshToken && t.expiresAt > new Date(),
      )

      if (!tokenExists) {
        throw new AppError('Refresh token inválido o expirado', 401)
      }

      // Generar nuevo access token
      const accessToken = this.generateAccessToken(user)

      return { accessToken }
    } catch (error) {
      if (error instanceof AppError) throw error
      throw new AppError('Token inválido', 401)
    }
  }

  generateAccessToken(user) {
    return jwt.sign(
      {
        userId: user._id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE || '15m' },
    )
  }

  generateRefreshToken(user) {
    return jwt.sign({ userId: user._id }, process.env.JWT_REFRESH_SECRET, {
      expiresIn: process.env.JWT_REFRESH_EXPIRE || '7d',
    })
  }
}

module.exports = LoginUserUseCase
