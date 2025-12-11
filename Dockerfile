# ==========================================
# ETAPA 1: Builder (Compilación)
# ==========================================
FROM node:20-alpine AS builder

# Instalar dependencias necesarias para compilación
RUN apk add --no-cache python3 make g++

WORKDIR /app

# 1. Copiar solo package files primero (mejor caché)
COPY package*.json ./

# 2. Instalar todas las dependencias
RUN npm install --no-audit --prefer-offline

# 3. Copiar código fuente
COPY . .

# ⚠ Eliminar dist si se copió desde la máquina local
#RUN rm -rf dist

# 4. Compilar la aplicación
RUN npm run build

# 🔍 DEBUG: Ver resultado de la compilación
RUN echo "📁 Contenido de dist/:" && \
    ls -la dist/ && \
    echo "" && \
    echo "📄 Verificando dist/src/main.js:" && \
    ls -la dist/src/main.js || echo "❌ dist/src/main.js NO EXISTE"

    # Debug opcional
RUN echo "📁 Contenido de dist/src/database/migrations:" && \
    ls -la dist/src/database/migrations || echo "❌ NO EXISTE MIGRATIONS"
# ==========================================
# ETAPA 2: Production (Imagen final)
# ==========================================
FROM node:20-alpine AS production

# ARG para variables de build-time
ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}

# Crear usuario no-root
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nestjs -u 1001

WORKDIR /app

# Copiar package.json
COPY package*.json ./

# Instalar solo dependencias de producción
RUN npm install --omit=dev --no-audit --prefer-offline && \
    npm cache clean --force

# Copiar código compilado desde builder
COPY --from=builder --chown=nestjs:nodejs /app/dist ./dist

# Copiar typeorm.config si existe
COPY --from=builder --chown=nestjs:nodejs /app/typeorm.config.ts ./typeorm.config.ts

# 🔹 Copiar migraciones
#COPY --from=builder --chown=nestjs:nodejs /app/src/database/migrations ./dist/src/database/migrations

# Copiar migraciones compiladas correctas
COPY --from=builder --chown=nestjs:nodejs /app/dist/src/database/migrations ./dist/src/database/migrations

# (Opcional) copiar migraciones .ts si necesitas debug (NO afectan a TypeORM en prod)
COPY --from=builder --chown=nestjs:nodejs /app/src/database/migrations ./src/database/migrations



# Crear directorios necesarios
RUN mkdir -p uploads logs && \
    chown -R nestjs:nodejs uploads logs

# Cambiar a usuario no-root
USER nestjs

# Exponer puerto
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/api/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Comando de inicio - CORRECTO: apunta a dist/src/main.js
CMD ["node", "dist/src/main.js"]