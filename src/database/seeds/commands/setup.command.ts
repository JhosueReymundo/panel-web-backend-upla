/* import { Command, CommandRunner } from 'nest-commander';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

@Command({
  name: 'setup',
  description: 'Setup completo: migraciones + seed'
})
export class SetupCommand extends CommandRunner {
  async run(): Promise<void> {
    console.log('🔄 Iniciando setup completo...');
    
    try {
      // 1. Ejecutar migraciones
      console.log('📦 Ejecutando migraciones...');
      await execAsync('npm run migration:run');
      console.log('✅ Migraciones completadas');
      
      // 2. Esperar 2 segundos
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // 3. Ejecutar seed
      console.log('🌱 Ejecutando seed...');
      await execAsync('npm run seed -- --skip-admin');
      console.log('✅ Seed completado');
      
      console.log('🎉 Setup completado exitosamente!');
      console.log('👉 Puedes acceder con el usuario administrador');
      
    } catch (error) {
      console.error('❌ Error en setup:', error.message);
      process.exit(1);
    }
  }
} */

  import { Command, CommandRunner, Option } from 'nest-commander';
import { SeedsService } from '../seeds.service';

interface SetupCommandOptions {
  email?: string;
  password?: string;
  skipAdmin?: boolean;
}

@Command({
  name: 'setup',
  description: 'Setup completo: migraciones + seed',
})
export class SetupCommand extends CommandRunner {
  constructor(private readonly seedService: SeedsService) {
    super();
  }

  async run(
    passedParams: string[],
    options?: SetupCommandOptions,
  ): Promise<void> {
    console.log('🔄 Iniciando setup completo...');
    console.log('⚠️  Este comando asume que las migraciones ya fueron ejecutadas');
    console.log('');

    try {
      // Ejecutar seed directamente
      console.log('🌱 Ejecutando seed...');
      await this.seedService.seed({
        adminEmail: options?.email,
        adminPassword: options?.password,
        skipAdmin: options?.skipAdmin,
      });

      console.log('');
      console.log('🎉 Setup completado exitosamente!');
      
      if (!options?.skipAdmin) {
        console.log('');
        console.log('═══════════════════════════════════════');
        console.log('📧 Email: ' + (options?.email || 'admin@upla.edu.pe'));
        console.log('🔑 Password: ' + (options?.password || 'Admin@2025'));
        console.log('═══════════════════════════════════════');
        console.log('⚠️  Cambia la contraseña después del primer login');
      }
    } catch (error) {
      console.error('❌ Error en setup:', error.message);
      throw error;
    }
  }

  @Option({
    flags: '-e, --email <email>',
    description: 'Email para el usuario administrador',
  })
  parseEmail(val: string): string {
    return val;
  }

  @Option({
    flags: '-p, --password <password>',
    description: 'Contraseña para el usuario administrador',
  })
  parsePassword(val: string): string {
    return val;
  }

  @Option({
    flags: '--skip-admin',
    description: 'Saltar creación de usuario administrador',
  })
  parseSkipAdmin(): boolean {
    return true;
  }
}