# AvilaTek Backend

Backend robusto construido con Node.js, Express y MongoDB, implementando Arquitectura Limpia (Onion Architecture) para máxima mantenibilidad y escalabilidad.

## 🏗️ Arquitectura Onion (Clean Architecture)

Este proyecto implementa la Arquitectura Onion, también conocida como Arquitectura Limpia, que se organiza en capas concéntricas:

### 🎯 Beneficios de la Arquitectura Onion

- **Independencia de Frameworks**: El núcleo de la aplicación no depende de la existencia de ninguna biblioteca o framework
- **Testeabilidad**: La lógica de negocio puede probarse sin UI, base de datos, servidor web o cualquier elemento externo
- **Independencia de UI**: La interfaz de usuario puede cambiar sin cambiar el resto del sistema
- **Independencia de Base de Datos**: La lógica de negocio no está acoplada a la base de datos
- **Independencia de Agentes Externos**: La lógica de negocio simplemente no sabe nada sobre el mundo exterior

### 🔄 Capas de la Arquitectura

1. **Domain Layer** (Centro)
   - `domain/entities/`: Entidades del negocio (User, Order, Product)
   - `domain/value-objects/`: Objetos de valor (Address, OrderItem)
   - `domain/repositories/`: Interfaces de repositorios
   - `domain/services/`: Servicios del dominio

2. **Application Layer**
   - `application/use-cases/`: Casos de uso de la aplicación
   - `application/interfaces/`: Interfaces de servicios
   - `application/dtos/`: Objetos de transferencia de datos

3. **Infrastructure Layer**
   - `infrastructure/database/`: Implementación de persistencia
   - `infrastructure/external-services/`: Servicios externos
   - `infrastructure/security/`: Implementaciones de seguridad
   - `infrastructure/config/`: Configuraciones

4. **Presentation Layer**
   - `presentation/controllers/`: Controladores HTTP
   - `presentation/routes/`: Definición de rutas
   - `presentation/validators/`: Validación de entrada
   - `presentation/serializers/`: Transformación de respuestas

## 🚀 Características

- **Autenticación**: JWT con refresh tokens
- **Autorización**: Roles y permisos granulares
- **Validación**: Express-validator para validación de entrada
- **Documentación**: Swagger/OpenAPI
- **Logging**: Winston para logs estructurados
- **Testing**: Jest para pruebas unitarias e integración
- **Docker**: Configuración para desarrollo y producción
- **Seguridad**: Helmet, rate limiting, CORS
- **Base de Datos**: MongoDB con Mongoose

## 🛠️ Tecnologías Principales

- **Runtime**: Node.js
- **Framework**: Express.js
- **Base de Datos**: MongoDB
- **ORM**: Mongoose
- **Autenticación**: JWT
- **Documentación**: Swagger
- **Contenedores**: Docker
- **Testing**: Jest
- **Logging**: Winston
- **Validación**: Express-validator

## 📦 Estructura del Proyecto

\`\`\`
avilaback/
├── src/
│ ├── domain/ # Reglas de negocio y entidades
│ ├── application/ # Casos de uso y lógica de aplicación
│ ├── infrastructure/ # Implementaciones técnicas
│ └── presentation/ # Controladores y rutas HTTP
├── tests/ # Pruebas unitarias e integración
├── docs/ # Documentación adicional
└── scripts/ # Scripts de utilidad
\`\`\`

## 🚀 Inicio Rápido

### Prerrequisitos

- Node.js >= 18
- pnpm
- Docker y Docker Compose

### Desarrollo Local

1. **Solo Base de Datos**:

   ```bash
   docker compose up mongodb -d
   pnpm dev
   ```

2. **Con Herramientas de Admin**:

   ```bash
   docker compose --profile admin up -d
   pnpm dev
   ```

3. **Stack Completo**:
   ```bash
   docker compose --profile fullstack up -d
   ```

### Endpoints Principales

- **API**: http://localhost:3001
- **Documentación**: http://localhost:3001/api-docs
- **MongoDB**: localhost:27017
- **Mongo Express**: http://localhost:8081

## 📝 API Endpoints

### Autenticación

- POST `/api/auth/register`: Registro de usuario
- POST `/api/auth/login`: Inicio de sesión
- POST `/api/auth/logout`: Cierre de sesión
- POST `/api/auth/refresh-token`: Renovar token
- GET `/api/auth/profile`: Obtener perfil

### Usuarios

- GET `/api/users`: Listar usuarios
- GET `/api/users/:id`: Obtener usuario
- PUT `/api/users/:id`: Actualizar usuario
- DELETE `/api/users/:id`: Eliminar usuario

### Productos

- GET `/api/products`: Listar productos
- POST `/api/products`: Crear producto
- GET `/api/products/:id`: Obtener producto
- PUT `/api/products/:id`: Actualizar producto
- DELETE `/api/products/:id`: Eliminar producto

### Órdenes

- GET `/api/orders`: Listar órdenes
- POST `/api/orders`: Crear orden
- GET `/api/orders/:id`: Obtener orden
- PUT `/api/orders/:id`: Actualizar orden
- DELETE `/api/orders/:id`: Eliminar orden

## 🔒 Variables de Entorno

```env
# Servidor
NODE_ENV=development
PORT=3001

# MongoDB
MONGODB_URI=mongodb://admin:password123@localhost:27017/avilaback?authSource=admin

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_REFRESH_SECRET=your-super-secret-refresh-key

# Email
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password

# Frontend
FRONTEND_URL=http://localhost:3000
```

## 🧪 Testing

```bash
# Ejecutar pruebas
pnpm test

# Pruebas con coverage
pnpm test:coverage

# Pruebas en modo watch
pnpm test:watch
```

## 📚 Documentación Adicional

- [Guía de Docker](DOCKER.md)
- [Guía de Contribución](CONTRIBUTING.md)
- [Changelog](CHANGELOG.md)

## 🤝 Contribución

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📜 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE.md](LICENSE.md) para más detalles.
