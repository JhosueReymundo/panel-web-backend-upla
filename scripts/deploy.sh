#!/bin/bash
# Script de despliegue en producción

set -e  # Detener en error

echo "🚀 Iniciando despliegue..."

# 1. Actualizar código
echo "📦 Actualizando código..."
git pull origin main

# 2. Generar secrets si no existen
if [ ! -f .env.production ]; then
    echo "🔐 Generando archivo .env..."
    ./scripts/generate-secrets.sh
    echo "✏️  Edita .env.production con tus configuraciones"
    nano .env.production
fi

# 3. Construir y desplegar
echo "🐳 Construyendo imágenes..."
docker-compose -f docker-compose.yml --profile production build

echo "🔄 Deteniendo servicios anteriores..."
docker-compose -f docker-compose.yml down

echo "🚀 Iniciando servicios..."
docker-compose -f docker-compose.yml --profile production up -d

echo "⏳ Esperando que los servicios estén saludables..."
sleep 30

# 4. Ejecutar migraciones
echo "🔄 Ejecutando migraciones..."
docker-compose exec backend npm run migration:run

echo "✅ Despliegue completado!"
echo ""
echo "📊 Servicios:"
echo "  - Backend: http://localhost:80"
echo "  - MySQL: localhost:3307"
echo ""
echo "📋 Comandos útiles:"
echo "  make logs          # Ver logs"
echo "  make shell         # Acceder al backend"
echo "  make backup        # Hacer backup"