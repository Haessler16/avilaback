# Guía de Contribución

## 🎯 Principios de Desarrollo

### 1. Arquitectura Onion

- Mantén las dependencias apuntando hacia el centro
- No permitas que las capas internas conozcan sobre las externas
- Las entidades del dominio deben ser POJOs (Plain Old JavaScript Objects)

### 2. Casos de Uso

- Un caso de uso = Una acción de negocio
- Mantén la lógica de negocio en los casos de uso
- Los controladores solo deben orquestar casos de uso

### 3. Controladores

- No incluyas lógica de negocio
- Maneja la conversión de request/response
- Delega la lógica a los casos de uso

### 4. Repositorios

- Implementa la interfaz definida en el dominio
- Mantén la lógica de persistencia aislada
- Usa patrones de repositorio para consultas complejas

## 📝 Convenciones de Código

### Nombrado

- **Clases**: PascalCase (UserRepository)
- **Métodos**: camelCase (createUser)
- **Variables**: camelCase (userEmail)
- **Constantes**: SNAKE_CASE (MAX_ATTEMPTS)

### Estructura de Archivos

- Un archivo por clase/componente
- Nombres descriptivos y completos
- Agrupa por funcionalidad, no por tipo

### Testing

- Pruebas unitarias para lógica de negocio
- Pruebas de integración para APIs
- Usa factories y fixtures para datos de prueba

## 🔄 Flujo de Trabajo Git

### Branches

- `main`: Producción
- `develop`: Desarrollo
- `feature/*`: Nuevas características
- `fix/*`: Correcciones
- `refactor/*`: Refactorizaciones

### Commits

```bash
# Formato
<tipo>(<alcance>): <descripción>

# Ejemplos
feat(auth): add refresh token functionality
fix(orders): correct total calculation
docs(readme): update installation steps
```

### Pull Requests

- Describe los cambios claramente
- Incluye pruebas relevantes
- Actualiza la documentación
- Sigue la plantilla de PR

## 🚀 Proceso de Desarrollo

1. **Planificación**
   - Revisa los issues existentes
   - Crea un nuevo issue si es necesario
   - Discute el enfoque en el issue

2. **Desarrollo**
   - Crea una nueva rama
   - Sigue las convenciones de código
   - Escribe pruebas
   - Actualiza la documentación

3. **Review**
   - Auto-revisa tu código
   - Solicita review de otros
   - Responde a los comentarios
   - Realiza los cambios necesarios

4. **Merge**
   - Asegura que las pruebas pasen
   - Resuelve conflictos si existen
   - Squash commits si es necesario
   - Merge a develop

## 🧪 Testing

### Unitarios

```bash
# Ejecutar pruebas unitarias
pnpm test:unit

# Con coverage
pnpm test:unit:coverage
```

### Integración

```bash
# Ejecutar pruebas de integración
pnpm test:integration

# Con coverage
pnpm test:integration:coverage
```

### E2E

```bash
# Ejecutar pruebas e2e
pnpm test:e2e
```

## 📚 Documentación

- Mantén el README actualizado
- Documenta las APIs con Swagger
- Incluye ejemplos de uso
- Actualiza el CHANGELOG

## 🐛 Reporte de Bugs

1. Verifica que el bug no esté reportado
2. Usa la plantilla de bug report
3. Incluye pasos para reproducir
4. Proporciona logs relevantes

## 💡 Propuesta de Features

1. Discute la idea en un issue
2. Proporciona casos de uso
3. Considera el impacto en la arquitectura
4. Espera feedback antes de implementar
