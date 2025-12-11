# 🐳 Guía de Docker para Panel Web Backend

## 📋 Requisitos Previos

- Docker instalado (versión 20.10 o superior)
- Docker Compose instalado (versión 2.0 o superior)
- Make (opcional, para usar Makefile)

## 🚀 Inicio Rápido

### 1. Preparar variables de entorno
```bash
# Copiar archivo de ejemplo
cp .env.production .env

# Editar con tus credenciales
nano .env
```

### 2. Construir y levantar servicios
```bash
# Opción 1: Con Make
make build
make up

# Opción 2: Con Docker Compose directamente
docker-compose build
docker-compose up -d
```

### 3. Ejecutar migraciones y seeds
```bash
# Con Make
make setup

# Con Docker Compose
docker-compose exec backend npm run migration:run
docker-compose exec backend npm run seed:prod
```

### 4. Verificar que todo funciona
```bash
# Ver logs
make logs-backend

# O directamente
docker-compose logs -f backend
```

## 📦 Comandos Disponibles

### Gestión de Servicios
```bash
make up           # Iniciar servicios
make up-dev       # Iniciar con phpMyAdmin
make down         # Detener servicios
make restart      # Reiniciar servicios
make logs         # Ver todos los logs
make logs-backend # Ver logs del backend
make logs-db      # Ver logs de MySQL
```

### Base de Datos
```bash
make migrate      # Ejecutar migraciones
make seed         # Ejecutar seeds
make setup        # Migraciones + seeds
make backup       # Crear backup de BD
make restore      # Restaurar backup
make db-shell     # Acceder a MySQL
```

### Desarrollo
```bash
make shell        # Acceder al contenedor backend
make rebuild      # Reconstruir todo
make clean        # Limpiar todo
```

## 🌐 URLs de Acceso

- **Backend API**: http://localhost:3000/api
- **phpMyAdmin** (solo desarrollo): http://localhost:8080
- **Health Check**: http://localhost:3000/api/health

## 📁 Estructura de Volúmenes
```
mysql_data     -> /var/lib/mysql (datos de MySQL)
uploads_data   -> /app/uploads (archivos subidos)
```

## 🔒 Seguridad en Producción

### ⚠️ IMPORTANTE: Cambiar antes de desplegar

1. **Credenciales de Base de Datos**
```env
   DB_PASSWORD=tu_password_super_seguro_aqui
   DB_ROOT_PASSWORD=otro_password_super_seguro
```

2. **Secrets de JWT**
```env
   JWT_ACCESS_TOKEN_SECRET=generar_secret_aleatorio_largo
   JWT_REFRESH_TOKEN_SECRET=otro_secret_aleatorio_diferente
```

3. **CORS Origin**
```env
   # Cambiar de * a tu dominio específico
   CORS_ORIGIN=https://tu-dominio.com
```

### Generar secrets seguros
```bash
# En Linux/Mac
openssl rand -base64 32

# En Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

## 🐛 Troubleshooting

### Problema: "Cannot connect to MySQL"
```bash
# Verificar que MySQL esté listo
docker-compose logs mysql

# Esperar a que el healthcheck pase
docker-compose ps
```

### Problema: "Port already in use"
```bash
# Cambiar puerto en .env
APP_PORT=3001

# O detener servicio que usa el puerto
sudo lsof -ti:3000 | xargs kill -9  # Linux/Mac
```

### Problema: "Permission denied en uploads"
```bash
# Dar permisos al volumen
docker-compose exec backend chown -R nestjs:nodejs /app/uploads
```

## 🔄 Actualización y Despliegue

### Actualizar aplicación
```bash
# 1. Detener servicios
make down

# 2. Actualizar código (git pull, etc.)
git pull origin main

# 3. Reconstruir imagen
make build

# 4. Iniciar servicios
make up

# 5. Ejecutar migraciones si hay cambios
make migrate
```

### Backup antes de actualizar
```bash
make backup
```

## 🗄️ Gestión de Base de Datos

### Backup manual
```bash
docker-compose exec mysql mysqldump -u root -p webuplav2 > backup.sql
```

### Restaurar backup
```bash
docker-compose exec -T mysql mysql -u root -p webuplav2 < backup.sql
```

### Acceder a MySQL directamente
```bash
docker-compose exec mysql mysql -u root -p
```

## 📊 Monitoreo

### Ver estado de contenedores
```bash
docker-compose ps
```

### Ver uso de recursos
```bash
docker stats
```

### Ver logs en tiempo real
```bash
docker-compose logs -f --tail=100 backend
```

## 🧹 Limpieza

### Eliminar todo (incluidos volúmenes)
```bash
make clean
```

### Eliminar solo contenedores
```bash
docker-compose down
```

### Mantener datos pero reiniciar
```bash
docker-compose restart
```