const bcrypt = require('bcryptjs')
const { AppError } = require('../../../shared/errors/AppError')

class RegisterUserUseCase {
  constructor(userRepository, emailService) {
    this.userRepository = userRepository
    this.emailService = emailService
  }

  async execute({ email, name, password, role = 'customer' }) {
    // Validar si el usuario ya existe
    const existingUser = await this.userRepository.findByEmail(email)
    if (existingUser) {
      throw new AppError('El email ya está registrado', 400)
    }

    // Crear nuevo usuario
    const user = await this.userRepository.create({
      email,
      name,
      password,
      role,
    })

    // Enviar email de verificación (opcional)
    try {
      await this.emailService.sendWelcomeEmail(user.email, user.name)
    } catch (error) {
      console.log('Error enviando email de bienvenida:', error)
    }

    return user
  }
}

module.exports = RegisterUserUseCase
