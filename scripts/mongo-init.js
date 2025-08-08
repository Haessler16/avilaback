// Script de inicialización para MongoDB
db = db.getSiblingDB('avilaback')

db.createUser({
  user: 'appuser',
  pwd: 'apppassword',
  roles: [
    {
      role: 'readWrite',
      db: 'myapp',
    },
  ],
})

// Crear colecciones iniciales
db.createCollection('users')
db.createCollection('sessions')

print('Base de datos inicializada correctamente')
