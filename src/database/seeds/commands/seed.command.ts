/* import { Command, CommandRunner, Option  } from "nest-commander";
import { SeedsService } from "../seeds.service";


interface SeedCommandOptions {
  email?: string;
  password?: string;
  skipAdmin?: boolean;
  clear?: boolean;
}
@Command({
  name: 'seed',
  description: 'Sembrar datos iniciales en la base de datos',
  options: { isDefault: false }
})
export class SeedCommand extends CommandRunner {

    constructor(private readonly seedService: SeedsService) {
    super();
  }

  async run(
    passedParam: string[],
    options?: SeedCommandOptions
  ): Promise<void> {
    console.log('🚀 Ejecutando comando seed...');
    
    if (options?.clear) {
      await this.seedService.clearSeedData();
      return;
    }

    await this.seedService.seed({
      adminEmail: options?.email,
      adminPassword: options?.password,
      skipAdmin: options?.skipAdmin
    });
    
    console.log('🎉 Seed completado exitosamente');
  }

  @Option({
    flags: '-e, --email <email>',
    description: 'Email para el usuario administrador'
  })
  parseEmail(val: string): string {
    return val;
  }

  @Option({
    flags: '-p, --password <password>',
    description: 'Contraseña para el usuario administrador'
  })
  parsePassword(val: string): string {
    return val;
  }

  @Option({
    flags: '--skip-admin',
    description: 'Saltar creación de usuario administrador',
    defaultValue: false
  })
  parseSkipAdmin(): boolean {
    return true;
  }

  @Option({
    flags: '--clear',
    description: 'Eliminar datos de seed (solo desarrollo)',
    defaultValue: false
  })
  parseClear(): boolean {
    return true;
  }
}
 */

import { Command, CommandRunner, Option } from 'nest-commander';
import { SeedsService } from '../seeds.service';

interface SeedCommandOptions {
  email?: string;
  password?: string;
  skipAdmin?: boolean;
  clear?: boolean;
}

@Command({
  name: 'seed',
  description: 'Sembrar datos iniciales en la base de datos',
})
export class SeedCommand extends CommandRunner {
  constructor(private readonly seedService: SeedsService) {
    super();
  }

  async run(
    passedParams: string[],
    options?: SeedCommandOptions,
  ): Promise<void> {
    console.log('🚀 Ejecutando comando seed...');
    console.log('📋 Opciones:', options);

    try {
      if (options?.clear) {
        console.log('🗑️  Limpiando datos de seed...');
        await this.seedService.clearSeedData();
        console.log('✅ Datos eliminados correctamente');
        return;
      }

      await this.seedService.seed({
        adminEmail: options?.email,
        adminPassword: options?.password,
        skipAdmin: options?.skipAdmin,
      });

      console.log('🎉 Seed completado exitosamente');
      
      if (!options?.skipAdmin) {
        console.log('');
        console.log('═══════════════════════════════════════');
        console.log('📧 Email: ' + (options?.email || 'admin@upla.edu.pe'));
        console.log('🔑 Password: ' + (options?.password || 'Admin@2025'));
        console.log('═══════════════════════════════════════');
        console.log('⚠️  Cambia la contraseña después del primer login');
      }
    } catch (error) {
      console.error('❌ Error en seed:', error.message);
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

  @Option({
    flags: '--clear',
    description: 'Eliminar datos de seed (solo desarrollo)',
  })
  parseClear(): boolean {
    return true;
  }
}