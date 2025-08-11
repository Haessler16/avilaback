const {
  RegisterUserUseCase,
  LoginUserUseCase,
} = require('../../application/use-cases/auth')
const {
  UserRepository,
} = require('../../infrastructure/database/repositories/UserRepository')
const {
  EmailService,
} = require('../../infrastructure/external-services/EmailService')
const { asyncHandler } = require('../../shared/utils/asyncHandler')
const { AppError } = require('../../shared/errors/AppError')

class AuthController {
  constructor() {
    this.userRepository = new UserRepository()
    this.emailService = new EmailService()

    this.registerUserUseCase = new RegisterUserUseCase(
      this.userRepository,
      this.emailService,
    )

    this.loginUserUseCase = new LoginUserUseCase(this.userRepository)

    // Vincular métodos
    this.register = this.register.bind(this)
    this.login = this.login.bind(this)
    this.logout = this.logout.bind(this)
    this.refreshToken = this.refreshToken.bind(this)
    this.getProfile = this.getProfile.bind(this)
  }

  async register(req, res) {
    const { email, name, password, confirmPassword } = req.body

    if (password !== confirmPassword) {
      throw new AppError('Las contraseñas no coinciden', 400)
    }

    const user = await this.registerUserUseCase.execute({
      email,
      name,
      password,
    })

    res.status(201).json({
      success: true,
      message: 'Usuario registrado exitosamente',
      data: { user },
    })
  }

  async login(req, res) {
    const { email, password } = req.body

    const result = await this.loginUserUseCase.execute({ email, password })

    // Configurar cookies seguras
    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 días
    }

    res.cookie('refreshToken', result.tokens.refreshToken, cookieOptions)

    res.status(200).json({
      success: true,
      message: 'Login exitoso',
      data: {
        user: result.user,
        accessToken: result.tokens.accessToken,
      },
    })
  }

  async logout(req, res) {
    const refreshToken = req.cookies.refreshToken

    if (refreshToken) {
      await this.userRepository.removeRefreshToken(
        req.user.userId,
        refreshToken,
      )
    }

    res.clearCookie('refreshToken')

    res.status(200).json({
      success: true,
      message: 'Logout exitoso',
    })
  }

  async refreshToken(req, res) {
    const refreshToken = req.cookies.refreshToken

    if (!refreshToken) {
      throw new AppError('Refresh token no encontrado', 401)
    }

    // Verificar y renovar tokens
    const result = await this.loginUserUseCase.refreshTokens(refreshToken)

    res.status(200).json({
      success: true,
      message: 'Token renovado exitosamente',
      data: { accessToken: result.accessToken },
    })
  }

  async getProfile(req, res) {
    const user = await this.userRepository.findById(req.user.userId)

    res.status(200).json({
      success: true,
      data: { user },
    })
  }
}

module.exports = AuthController
