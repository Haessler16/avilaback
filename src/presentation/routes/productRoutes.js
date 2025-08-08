const express = require('express')
const ProductController = require('../controllers/ProductController')
const {
  validateProduct,
  validateProductUpdate,
} = require('../validators/productValidators')
const {
  authenticate,
  authorize,
} = require('../../infrastructure/middleware/auth')
const {
  uploadProductImages,
} = require('../../infrastructure/middleware/upload')

const router = express.Router()
const productController = new ProductController()

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Obtener lista de productos
 *     tags: [Products]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de productos obtenida exitosamente
 */
router.get('/', productController.getProducts)
router.get('/search', productController.searchProducts)
router.get('/category/:category', productController.getProductsByCategory)
router.get('/:id', productController.getProductById)

// Rutas protegidas
router.use(authenticate)
router.post(
  '/',
  authorize(['admin', 'vendor']),
  uploadProductImages,
  validateProduct,
  productController.createProduct,
)

router.put(
  '/:id',
  authorize(['admin', 'vendor']),
  validateProductUpdate,
  productController.updateProduct,
)

router.delete(
  '/:id',
  authorize(['admin', 'vendor']),
  productController.deleteProduct,
)

module.exports = router
