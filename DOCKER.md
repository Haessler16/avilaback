# Docker Setup - AvilaTek Backend

Este proyecto usa Docker de manera flexible para diferentes escenarios de desarrollo.

## 🐳 Comandos Disponibles

### 1. Solo MongoDB (Recomendado para desarrollo)

```bash
# Iniciar solo MongoDB
docker compose up mongodb -d

# Ejecutar la app localmente
pnpm dev
```

### 2. MongoDB + Mongo Express (Para administración)

```bash
# Iniciar MongoDB + interfaz web
docker compose --profile admin up -d

# Acceder a Mongo Express: http://localhost:8081 (admin:pass)
```

### 3. Stack Completo (App + MongoDB + Mongo Express)

```bash
# Todo en Docker
docker compose --profile fullstack up -d
```

### 4. Solo MongoDB en background

```bash
# Para desarrollo rápido
docker compose up mongodb -d
```

## 🔧 Configuración

- **MongoDB**: localhost:27017
  - Usuario: `admin`
  - Contraseña: `password123`
  - Base de datos: `avilaback`

- **Mongo Express**: http://localhost:8081
  - Usuario: `admin`
  - Contraseña: `pass`

- **App**: http://localhost:3001 (cuando use fullstack)

## 📁 Perfiles

- **default**: Solo MongoDB
- **admin**: MongoDB + Mongo Express
- **fullstack**: MongoDB + Mongo Express + App Node.js

## 🛑 Detener Servicios

```bash
# Detener todo
docker compose down

# Detener y eliminar volúmenes (¡Cuidado! Elimina los datos)
docker compose down -v
```

## 💡 Recomendación

Para desarrollo, usa solo MongoDB en Docker y ejecuta la app localmente:

```bash
docker compose up mongodb -d
pnpm dev
```

Esto te da:

- ✅ Menos recursos de Docker
- ✅ Hot reload en la aplicación
- ✅ Debug más fácil
- ✅ MongoDB persistente

