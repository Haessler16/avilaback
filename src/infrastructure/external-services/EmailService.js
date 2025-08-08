const nodemailer = require('nodemailer')
const logger = require('../../shared/utils/logger')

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
      subject: '¡Bienvenido a nuestra tienda!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>¡Hola ${name}!</h2>
          <p>Gracias por registrarte en nuestra plataforma de e-commerce.</p>
          <p>Ahora puedes explorar nuestros productos y realizar tus compras.</p>
          <p>¡Esperamos que tengas una excelente experiencia de compra!</p>
        </div>
      `,
    }

    try {
      await this.transporter.sendMail(mailOptions)
      logger.info(`Email de bienvenida enviado a: ${email}`)
    } catch (error) {
      logger.error('Error enviando email de bienvenida:', error)
      throw error
    }
  }

  async sendOrderConfirmation(email, order) {
    const mailOptions = {
      from: process.env.FROM_EMAIL,
      to: email,
      subject: `Confirmación de pedido #${order.orderNumber}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>¡Tu pedido ha sido confirmado!</h2>
          <p><strong>Número de pedido:</strong> ${order.orderNumber}</p>
          <p><strong>Total:</strong> ${order.totalAmount.toFixed(2)}</p>
          <p><strong>Estado:</strong> ${order.status}</p>
          
          <h3>Productos:</h3>
          <ul>
            ${order.items
              .map(
                (item) => `
              <li>${item.productName} - Cantidad: ${item.quantity} - ${item.totalPrice.toFixed(2)}</li>
            `,
              )
              .join('')}
          </ul>
          
          <p>Te notificaremos cuando tu pedido sea enviado.</p>
          <p>¡Gracias por tu compra!</p>
        </div>
      `,
    }

    try {
      await this.transporter.sendMail(mailOptions)
      logger.info(
        `Email de confirmación enviado para pedido: ${order.orderNumber}`,
      )
    } catch (error) {
      logger.error('Error enviando email de confirmación:', error)
    }
  }
}

module.exports = EmailService
