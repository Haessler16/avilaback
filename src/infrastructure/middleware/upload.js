const multer = require('multer')
const path = require('path')
const { AppError } = require('../../shared/errors/AppError')

// Configuración de almacenamiento
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9)
    cb(
      null,
      file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname),
    )
  },
})

// Filtro de archivos
const fileFilter = (req, file, cb) => {
  // Aceptar solo imágenes
  if (file.mimetype.startsWith('image/')) {
    cb(null, true)
  } else {
    cb(new AppError('Solo se permiten imágenes', 400), false)
  }
}

// Configuración de multer
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB máximo
    files: 5, // máximo 5 archivos
  },
})

// Middleware para manejar errores de multer
const handleMulterError = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      throw new AppError('El archivo es demasiado grande. Máximo 5MB', 400)
    }
    if (err.code === 'LIMIT_FILE_COUNT') {
      throw new AppError('Demasiados archivos. Máximo 5 archivos', 400)
    }
    throw new AppError('Error al subir archivo: ' + err.message, 400)
  }
  next(err)
}

module.exports = {
  upload,
  handleMulterError,
}
