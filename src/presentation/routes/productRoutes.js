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
const { upload } = require('../../infrastructure/middleware/upload')

const router = express.Router()
const productController = new ProductController()

/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       required: [name, description, price, category, stock]
 *       properties:
 *         name:
 *           type: string
 *           example: "Laptop Gaming Pro"
 *         description:
 *           type: string
 *           example: "Potente laptop para gaming con RTX 4080"
 *         price:
 *           type: number
 *           format: float
 *           example: 1299.99
 *         category:
 *           type: string
 *           example: "electronics"
 *         stock:
 *           type: integer
 *           minimum: 0
 *           example: 50
 *         images:
 *           type: array
 *           items:
 *             type: string
 *           example: ["laptop-1.jpg", "laptop-2.jpg"]
 *         specifications:
 *           type: object
 *           example: {
 *             "processor": "Intel i9",
 *             "ram": "32GB",
 *             "storage": "1TB SSD"
 *           }
 *   responses:
 *     ProductSuccess:
 *       description: Operación exitosa
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               success:
 *                 type: boolean
 *                 example: true
 *               data:
 *                 type: object
 *               message:
 *                 type: string
 *     ProductError:
 *       description: Error en la operación
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               success:
 *                 type: boolean
 *                 example: false
 *               error:
 *                 type: string
 *
 * /api/products:
 *   get:
 *     summary: Obtener lista de productos
 *     description: Retorna una lista paginada de productos con opciones de filtrado
 *     tags: [Products]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Número de página para la paginación
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *         description: Cantidad de productos por página
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filtrar productos por categoría
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Término de búsqueda para filtrar productos
 *     responses:
 *       200:
 *         description: Lista de productos obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     products:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Product'
 *                     pagination:
 *                       type: object
 *                       properties:
 *                         total:
 *                           type: integer
 *                           example: 100
 *                         pages:
 *                           type: integer
 *                           example: 5
 *                         currentPage:
 *                           type: integer
 *                           example: 1
 *                         limit:
 *                           type: integer
 *                           example: 20
 *       400:
 *         $ref: '#/components/responses/ProductError'
 */
router.get('/', productController.getProducts)
/**
 * @swagger
 * /api/products/search:
 *   get:
 *     summary: Buscar productos
 *     description: Busca productos por término de búsqueda
 *     tags: [Products]
 *     parameters:
 *       - in: query
 *         name: q
 *         required: true
 *         schema:
 *           type: string
 *         description: Término de búsqueda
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
 *     responses:
 *       200:
 *         description: Búsqueda exitosa
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     products:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Product'
 *                     pagination:
 *                       type: object
 *                       properties:
 *                         total:
 *                           type: integer
 *                         pages:
 *                           type: integer
 *                         currentPage:
 *                           type: integer
 *                         limit:
 *                           type: integer
 *       400:
 *         $ref: '#/components/responses/ProductError'
 */
router.get('/search', productController.searchProducts)

/**
 * @swagger
 * /api/products/category/{category}:
 *   get:
 *     summary: Obtener productos por categoría
 *     description: Retorna productos filtrados por categoría
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: category
 *         required: true
 *         schema:
 *           type: string
 *         description: Categoría de productos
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
 *     responses:
 *       200:
 *         description: Productos obtenidos exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     products:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Product'
 *                     pagination:
 *                       type: object
 *                       properties:
 *                         total:
 *                           type: integer
 *                         pages:
 *                           type: integer
 *                         currentPage:
 *                           type: integer
 *                         limit:
 *                           type: integer
 *       404:
 *         $ref: '#/components/responses/ProductError'
 */
router.get('/category/:category', productController.getProductsByCategory)

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Obtener producto por ID
 *     description: Retorna los detalles de un producto específico
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del producto
 *     responses:
 *       200:
 *         description: Producto obtenido exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     product:
 *                       $ref: '#/components/schemas/Product'
 *       404:
 *         $ref: '#/components/responses/ProductError'
 */
router.get('/:id', productController.getProductById)

// Rutas protegidas
router.use(authenticate)

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Crear nuevo producto
 *     description: Crea un nuevo producto (requiere rol de admin o customer)
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [name, description, price, category, stock]
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Laptop Gaming Pro"
 *               description:
 *                 type: string
 *                 example: "Potente laptop para gaming con RTX 4080"
 *               price:
 *                 type: number
 *                 format: float
 *                 example: 1299.99
 *               category:
 *                 type: string
 *                 example: "electronics"
 *               stock:
 *                 type: integer
 *                 minimum: 0
 *                 example: 50
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *               specifications:
 *                 type: object
 *                 example: {
 *                   "processor": "Intel i9",
 *                   "ram": "32GB",
 *                   "storage": "1TB SSD"
 *                 }
 *     responses:
 *       201:
 *         description: Producto creado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     product:
 *                       $ref: '#/components/schemas/Product'
 *       400:
 *         $ref: '#/components/responses/ProductError'
 *       401:
 *         $ref: '#/components/responses/ProductError'
 *       403:
 *         $ref: '#/components/responses/ProductError'
 */
router.post(
  '/',
  authorize(['admin', 'customer']),
  upload.array('images', 5),
  validateProduct,
  productController.createProduct,
)

/**
 * @swagger
 * /api/products/{id}:
 *   put:
 *     summary: Actualizar producto
 *     description: Actualiza un producto existente (requiere rol de admin o customer)
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del producto
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *                 format: float
 *               category:
 *                 type: string
 *               stock:
 *                 type: integer
 *                 minimum: 0
 *               specifications:
 *                 type: object
 *     responses:
 *       200:
 *         description: Producto actualizado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     product:
 *                       $ref: '#/components/schemas/Product'
 *       400:
 *         $ref: '#/components/responses/ProductError'
 *       401:
 *         $ref: '#/components/responses/ProductError'
 *       403:
 *         $ref: '#/components/responses/ProductError'
 *       404:
 *         $ref: '#/components/responses/ProductError'
 */
router.put(
  '/:id',
  authorize(['admin', 'customer']),
  validateProductUpdate,
  productController.updateProduct,
)

/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: Eliminar producto
 *     description: Elimina un producto existente (requiere rol de admin o customer)
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del producto
 *     responses:
 *       200:
 *         description: Producto eliminado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Producto eliminado exitosamente"
 *       401:
 *         $ref: '#/components/responses/ProductError'
 *       403:
 *         $ref: '#/components/responses/ProductError'
 *       404:
 *         $ref: '#/components/responses/ProductError'
 */
router.delete(
  '/:id',
  authorize(['admin', 'customer']),
  productController.deleteProduct,
)

module.exports = router
