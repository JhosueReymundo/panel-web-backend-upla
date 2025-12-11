// ecosystem.config.js
module.exports = {
  apps: [
    {
      name: 'nest-app',
      script: './dist/main.js',
      
      // Instancias (cluster mode)
      instances: 'max', // Usa todos los CPUs disponibles
      exec_mode: 'cluster',
      
      // Auto-restart
      watch: false,
      max_memory_restart: '500M',
      
      // Logs
      error_file: './logs/pm2-error.log',
      out_file: './logs/pm2-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      merge_logs: true,
      
      // Variables de entorno para DESARROLLO
      env: {
        NODE_ENV: 'development',
        PORT: 3000,
      },
      
      // Variables de entorno para PRODUCCIÓN
      env_production: {
        NODE_ENV: 'production',
        PORT: 3000,
        
        // SQL Server Production
        DB_HOST: process.env.DB_HOST || 'localhost',
        DB_PORT: process.env.DB_PORT || 1433,
        DB_USERNAME: process.env.DB_USERNAME || 'sa',
        DB_PASSWORD: process.env.DB_PASSWORD,
        DB_DATABASE: process.env.DB_DATABASE || 'nest_production',
        
        // JWT
        JWT_SECRET: process.env.JWT_SECRET,
        JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '3600',
        
        // CORS
        CORS_ORIGIN: process.env.CORS_ORIGIN || 'https://tudominio.com',
      },
      
      // Variables de entorno para STAGING (opcional)
      env_staging: {
        NODE_ENV: 'staging',
        PORT: 3001,
        DB_HOST: process.env.STAGING_DB_HOST,
        DB_PORT: 1433,
        DB_USERNAME: process.env.STAGING_DB_USERNAME,
        DB_PASSWORD: process.env.STAGING_DB_PASSWORD,
        DB_DATABASE: process.env.STAGING_DB_DATABASE,
        JWT_SECRET: process.env.STAGING_JWT_SECRET,
      },
    },
  ],
  
  // Configuración de despliegue (opcional pero útil)
  deploy: {
    production: {
      user: 'deploy',
      host: '192.168.1.100', // Tu servidor
      ref: 'origin/main',
      repo: 'git@github.com:tu-usuario/tu-proyecto.git',
      path: '/var/www/nest-app',
      'post-deploy': 'npm install && npm run build && pm2 reload ecosystem.config.js --env production',
      env: {
        NODE_ENV: 'production',
      },
    },
  },
};