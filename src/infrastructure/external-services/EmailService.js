const nodemailer = require('nodemailer')

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })
  }

  async sendWelcomeEmail(email, name) {
    const mailOptions = {
      from: process.env.FROM_EMAIL,
      to: email,
      subject: '¡Bienvenido a nuestra plataforma!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>¡Hola ${name}!</h2>
          <p>Gracias por registrarte en nuestra plataforma.</p>
          <p>Ahora puedes explorar nuestros servicios y realizar tus reservas.</p>
          <p>¡Esperamos que tengas una excelente experiencia!</p>
        </div>
      `,
    }

    try {
      await this.transporter.sendMail(mailOptions)
      console.log(`Email de bienvenida enviado a: ${email}`)
    } catch (error) {
      console.error('Error enviando email de bienvenida:', error)
      throw error
    }
  }
}

module.exports = { EmailService }
