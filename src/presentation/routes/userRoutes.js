const express = require('express')
const router = express.Router()
const { authenticate } = require('../../infrastructure/middleware/auth')
const UserRepository = require('../../infrastructure/database/repositories/UserRepository')

const userRepository = new UserRepository()

/**
 * @swagger
 * /api/users/profile:
 *   get:
 *     summary: Obtener perfil del usuario
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Perfil del usuario obtenido exitosamente
 *       401:
 *         description: No autorizado
 */
router.get('/profile', authenticate, (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      id: req.user.userId,
      email: req.user.email,
      name: req.user.name,
      role: req.user.role,
    },
  })
})

/**
 * @swagger
 * /api/users/profile:
 *   put:
 *     summary: Actualizar perfil del usuario
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               phone:
 *                 type: string
 *     responses:
 *       200:
 *         description: Perfil actualizado exitosamente
 *       401:
 *         description: No autorizado
 */
router.put('/profile', authenticate, async (req, res) => {
  const { name, email, phone } = req.body
  const userId = req.user.userId

  const user = await userRepository.update(userId, {
    name,
    email,
    phone,
  })

  res.status(200).json({
    success: true,
    message: 'Perfil actualizado exitosamente',
    data: { user },
  })
})

/**
 * @swagger
 * /api/users/addresses:
 *   post:
 *     summary: Agregar dirección al usuario
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - street
 *               - city
 *               - state
 *               - zipCode
 *               - country
 *             properties:
 *               street:
 *                 type: string
 *               city:
 *                 type: string
 *               state:
 *                 type: string
 *               zipCode:
 *                 type: string
 *               country:
 *                 type: string
 *               isDefault:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Dirección agregada exitosamente
 *       401:
 *         description: No autorizado
 */
router.post('/addresses', authenticate, async (req, res) => {
  const userId = req.user.userId
  const addressData = req.body

  const user = await userRepository.findById(userId)
  user.addresses.push(addressData)

  if (addressData.isDefault) {
    user.addresses.forEach((addr, index) => {
      if (index !== user.addresses.length - 1) {
        addr.isDefault = false
      }
    })
  }

  await user.save()

  res.status(200).json({
    success: true,
    message: 'Dirección agregada exitosamente',
    data: { addresses: user.addresses },
  })
})

module.exports = router
