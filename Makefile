# ==========================================
# Makefile para Panel Web Backend
# ==========================================

.PHONY: help build up up-dev down restart logs logs-backend logs-db shell db-shell migrate seed setup backup restore clean rebuild

# Variables
COMPOSE = docker-compose
BACKEND_CONTAINER = panel_backend
DB_CONTAINER = panel_mysql

# Default target
help:
	@echo "🚀 Comandos disponibles:"
	@echo ""
	@echo "  make build        - Construir las imágenes Docker"
	@echo "  make up           - Iniciar todos los servicios"
	@echo "  make up-dev       - Iniciar servicios + phpMyAdmin"
	@echo "  make down         - Detener todos los servicios"
	@echo "  make restart      - Reiniciar todos los servicios"
	@echo "  make logs         - Ver logs de todos los servicios"
	@echo "  make logs-backend - Ver logs solo del backend"
	@echo "  make logs-db      - Ver logs solo de la base de datos"
	@echo "  make shell        - Acceder al shell del backend"
	@echo "  make db-shell     - Acceder al shell de MySQL"
	@echo "  make migrate      - Ejecutar migraciones"
	@echo "  make seed         - Ejecutar seeds"
	@echo "  make setup        - Ejecutar migraciones + seeds"
	@echo "  make backup       - Hacer backup de la base de datos"
	@echo "  make restore      - Restaurar backup de la base de datos"
	@echo "  make clean        - Limpiar contenedores, volúmenes e imágenes"
	@echo "  make rebuild      - Reconstruir y reiniciar todo"

# Construir imágenes
build:
	@echo "🔨 Construyendo imágenes..."
	$(COMPOSE) build --no-cache

# Iniciar servicios
up:
	@echo "🚀 Iniciando servicios..."
	$(COMPOSE) up -d
	@echo "✅ Servicios iniciados"
	@echo "📊 Backend: http://localhost:3000"

# Iniciar con phpMyAdmin
up-dev:
	@echo "🚀 Iniciando servicios en modo desarrollo..."
	$(COMPOSE) --profile development up -d
	@echo "✅ Servicios iniciados"
	@echo "📊 Backend: http://localhost:3000"
	@echo "🗄️  phpMyAdmin: http://localhost:8080"

# Detener servicios
down:
	@echo "🛑 Deteniendo servicios..."
	$(COMPOSE) down
	@echo "✅ Servicios detenidos"

# Reiniciar servicios
restart:
	@echo "🔄 Reiniciando servicios..."
	$(COMPOSE) restart
	@echo "✅ Servicios reiniciados"

# Ver logs
logs:
	$(COMPOSE) logs -f

logs-backend:
	$(COMPOSE) logs -f backend

logs-db:
	$(COMPOSE) logs -f mysql

# Acceder al shell del backend
shell:
	@echo "🐚 Accediendo al shell del backend..."
	$(COMPOSE) exec backend sh

# Acceder al shell de MySQL
db-shell:
	@echo "🗄️  Accediendo a MySQL..."
	$(COMPOSE) exec mysql mysql -u root -p$(DB_ROOT_PASSWORD) $(DB_NAME)

# Ejecutar migraciones
migrate:
	@echo "🔄 Ejecutando migraciones..."
	$(COMPOSE) exec backend npm run migration:run
	@echo "✅ Migraciones completadas"

# Ejecutar seeds
seed:
	@echo "🌱 Ejecutando seeds..."
	$(COMPOSE) exec backend npm run seed:prod
	@echo "✅ Seeds completados"

# Setup completo
setup:
	@echo "🔧 Configuración inicial completa..."
	$(COMPOSE) exec backend npm run setup:prod
	@echo "✅ Setup completado"

# Backup de base de datos
backup:
	@echo "💾 Creando backup..."
	@mkdir -p ./backups
	$(COMPOSE) exec -T mysql mysqldump -u root -p$(DB_ROOT_PASSWORD) $(DB_NAME) > ./backups/backup_$(shell date +%Y%m%d_%H%M%S).sql
	@echo "✅ Backup creado en ./backups/"

# Restaurar backup
restore:
	@echo "📥 Restaurando backup..."
	@read -p "Ingresa el nombre del archivo de backup: " backup_file; \
	$(COMPOSE) exec -T mysql mysql -u root -p$(DB_ROOT_PASSWORD) $(DB_NAME) < ./backups/$$backup_file
	@echo "✅ Backup restaurado"

# Limpiar todo
clean:
	@echo "🧹 Limpiando contenedores, volúmenes e imágenes..."
	$(COMPOSE) down -v --rmi all
	@echo "✅ Limpieza completada"

# Reconstruir todo
rebuild:
	@echo "🔨 Reconstruyendo todo..."
	$(COMPOSE) down -v
	$(COMPOSE) build --no-cache
	$(COMPOSE) up -d
	@echo "✅ Reconstrucción completada"