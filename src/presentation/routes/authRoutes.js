const express = require('express')
const AuthController = require('../controllers/AuthController')
const {
  validateRegister,
  validateLogin,
} = require('../validators/authValidators')
const { auth } = require('../../infrastructure/middleware/auth')
const {
  rateLimitAuth,
} = require('../../infrastructure/middleware/rateLimiting')
const { asyncHandler } = require('../../shared/utils/asyncHandler')

const router = express.Router()
const authController = new AuthController()

// Los métodos del controlador están correctamente vinculados en el constructor

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Registrar nuevo usuario
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - name
 *               - password
 *               - confirmPassword
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               name:
 *                 type: string
 *               password:
 *                 type: string
 *                 minLength: 8
 *               confirmPassword:
 *                 type: string
 *     responses:
 *       201:
 *         description: Usuario registrado exitosamente
 *       400:
 *         description: Datos inválidos
 */
router.post(
  '/register',
  rateLimitAuth,
  validateRegister,
  asyncHandler(authController.register),
)

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Iniciar sesión
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login exitoso
 *       401:
 *         description: Credenciales inválidas
 */
router.post(
  '/login',
  rateLimitAuth,
  validateLogin,
  asyncHandler(authController.login),
)

router.post('/logout', auth, asyncHandler(authController.logout))

router.post('/refresh-token', asyncHandler(authController.refreshToken))

router.get('/profile', auth, asyncHandler(authController.getProfile))

module.exports = router
