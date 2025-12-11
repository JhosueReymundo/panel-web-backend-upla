/* import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Dependencia } from '../../modules/dependencia/entities/dependencia.entity';
import { Escuela } from '../../modules/escuela/entities/escuela.entity';
import { Rol } from '../../modules/rol/entities/rol.entity';
import { Usuario } from '../../modules/usuario/entities/usuario.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class SeedsService {
  private readonly logger = new Logger(SeedsService.name);

  constructor(
    @InjectRepository(Rol)
    private readonly rolRepository: Repository<Rol>,
    
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    
    @InjectRepository(Escuela)
    private readonly escuelaRepository: Repository<Escuela>,
    
    @InjectRepository(Dependencia)
    private readonly dependenciaRepository: Repository<Dependencia>,
  ) {}

  async seed(options?: { 
    adminEmail?: string; 
    adminPassword?: string;
    skipAdmin?: boolean;
  }) {
    this.logger.log('🌱 Iniciando seed de base de datos...');
    
    try {
      // 1. Seed de Roles
      await this.seedRoles();
      
      // 2. Seed de Escuelas
      await this.seedEscuelas();
      
      // 3. Seed de Dependencias
      await this.seedDependencias();
      
      // 4. Seed de Usuario Admin (opcional)
      if (!options?.skipAdmin) {
        const adminEmail = options?.adminEmail || 'admin@upla.edu.pe';
        const adminPassword = options?.adminPassword || 'Admin@2025';
        await this.seedAdminUser(adminEmail, adminPassword);
      }
      
      this.logger.log('✅ Seed completado exitosamente');
      
    } catch (error) {
      this.logger.error('❌ Error en seed:', error);
      throw error;
    }
  }

  private async seedRoles(): Promise<void> {
    const roles = [
      { nombreRol: 'Administrador', descripcion: 'Acceso total al sistema' },
      { nombreRol: 'Editor', descripcion: 'Puede crear y editar contenido' },
      { nombreRol: 'Lector', descripcion: 'Solo lectura' },
      { nombreRol: 'Director', descripcion: 'Director de escuela' },
      { nombreRol: 'Docente', descripcion: 'Personal docente' },
    ];

    for (const rolData of roles) {
      const exists = await this.rolRepository.findOne({ 
        where: { nombreRol: rolData.nombreRol } 
      });
      
      if (!exists) {
        const rol = this.rolRepository.create(rolData);
        await this.rolRepository.save(rol);
        this.logger.log(`✅ Rol creado: ${rolData.nombreRol}`);
      }
    }
  }

  private async seedEscuelas(): Promise<void> {
    const escuelas = [
      { nombreEscuela: 'Ingeniería de Sistemas' },
      { nombreEscuela: 'Ingeniería Civil' },
      { nombreEscuela: 'Ingeniería Industrial' },
      { nombreEscuela: 'Ingeniería Ambiental' },
      { nombreEscuela: 'Administración' },
      { nombreEscuela: 'Contabilidad' },
      { nombreEscuela: 'Economía' },
    ];

    for (const escuelaData of escuelas) {
      const exists = await this.escuelaRepository.findOne({ 
        where: { nombreEscuela: escuelaData.nombreEscuela } 
      });
      
      if (!exists) {
        const escuela = this.escuelaRepository.create(escuelaData);
        await this.escuelaRepository.save(escuela);
        this.logger.log(`✅ Escuela creada: ${escuelaData.nombreEscuela}`);
      }
    }
  }

  private async seedDependencias(): Promise<void> {
    const dependencias = [
      { nombre: 'Dirección Académica' },
      { nombre: 'Dirección Administrativa' },
      { nombre: 'Biblioteca' },
      { nombre: 'Registro Central' },
      { nombre: 'Bienestar Universitario' },
    ];

    for (const depData of dependencias) {
      const exists = await this.dependenciaRepository.findOne({ 
        where: { nombre: depData.nombre } 
      });
      
      if (!exists) {
        const dependencia = this.dependenciaRepository.create(depData);
        await this.dependenciaRepository.save(dependencia);
        this.logger.log(`✅ Dependencia creada: ${depData.nombre}`);
      }
    }
  }

  private async seedAdminUser(email: string, password: string): Promise<void> {
    const exists = await this.usuarioRepository.findOne({ 
      where: { email } 
    });
    
    if (exists) {
      this.logger.warn(`⚠️ Usuario admin ya existe: ${email}`);
      return;
    }

    // Buscar rol Administrador
    const adminRol = await this.rolRepository.findOne({ 
      where: { nombreRol: 'Administrador' } 
    });

    if (!adminRol) {
      throw new Error('Rol Administrador no encontrado');
    }

    // Encriptar contraseña
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(password, salt);

    const adminUser = this.usuarioRepository.create({
      nombre: 'Admin',
      apellido: 'Sistema',
      email,
      password: hashedPassword,
      rol: adminRol,
      esActivo: true,
      createdAt: new Date(),
      updatedAt: new Date()
    });

    await this.usuarioRepository.save(adminUser);
    
    this.logger.log(`✅ Usuario administrador creado:`);
    this.logger.log(`   📧 Email: ${email}`);
    this.logger.log(`   🔑 Contraseña: ${password}`);
    this.logger.log(`   ⚠️ Cambia esta contraseña después del primer login!`);
  }

  // Método para limpiar datos de seed (solo desarrollo)
  async clearSeedData(): Promise<void> {
    this.logger.warn('⚠️ Eliminando datos de seed...');
    
    // Eliminar usuario admin
    await this.usuarioRepository.delete({ email: 'admin@unaj.edu.pe' });
    
    this.logger.log('✅ Datos de seed eliminados');
  }
} */
import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Dependencia } from '../../modules/dependencia/entities/dependencia.entity';
import { Escuela } from '../../modules/escuela/entities/escuela.entity';
import { Rol } from '../../modules/rol/entities/rol.entity';
import { Usuario } from '../../modules/usuario/entities/usuario.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class SeedsService {
  private readonly logger = new Logger(SeedsService.name);

  constructor(
    @InjectRepository(Rol)
    private readonly rolRepository: Repository<Rol>,
    
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    
    @InjectRepository(Escuela)
    private readonly escuelaRepository: Repository<Escuela>,
    
    @InjectRepository(Dependencia)
    private readonly dependenciaRepository: Repository<Dependencia>,
  ) {}

  async seed(options?: { 
    adminEmail?: string; 
    adminPassword?: string;
    skipAdmin?: boolean;
  }) {
    this.logger.log('🌱 Iniciando seed de base de datos...');
    
    try {
      // 1. Seed de Roles
      await this.seedRoles();
      
      // 2. Seed de Escuelas
      await this.seedEscuelas();
      
      // 3. Seed de Dependencias
      await this.seedDependencias();
      
      // 4. Seed de Usuario Admin (opcional)
      if (!options?.skipAdmin) {
        const adminEmail = options?.adminEmail || 'admin@upla.edu.pe';
        const adminPassword = options?.adminPassword || 'Admin@2025';
        await this.seedAdminUser(adminEmail, adminPassword);
      }
      
      this.logger.log('✅ Seed completado exitosamente');
      
    } catch (error) {
      this.logger.error('❌ Error en seed:', error);
      throw error;
    }
  }

  private async seedRoles(): Promise<void> {
    const roles = [
      { nombreRol: 'Administrador', descripcion: 'Acceso total al sistema' },
      { nombreRol: 'Editor', descripcion: 'Puede crear y editar contenido' },
      { nombreRol: 'Lector', descripcion: 'Solo lectura' },
      { nombreRol: 'Director', descripcion: 'Director de escuela' },
      { nombreRol: 'Docente', descripcion: 'Personal docente' },
    ];

    for (const rolData of roles) {
      const exists = await this.rolRepository.findOne({ 
        where: { nombreRol: rolData.nombreRol } 
      });
      
      if (!exists) {
        const rol = this.rolRepository.create(rolData);
        await this.rolRepository.save(rol);
        this.logger.log(`✅ Rol creado: ${rolData.nombreRol}`);
      } else {
        this.logger.log(`⏭️  Rol ya existe: ${rolData.nombreRol}`);
      }
    }
  }

  private async seedEscuelas(): Promise<void> {
    const escuelas = [
      { nombreEscuela: 'Ingeniería de Sistemas' },
      { nombreEscuela: 'Ingeniería Civil' },
      { nombreEscuela: 'Ingeniería Industrial' },
      { nombreEscuela: 'Ingeniería Ambiental' },
      { nombreEscuela: 'Administración' },
      { nombreEscuela: 'Contabilidad' },
      { nombreEscuela: 'Economía' },
    ];

    for (const escuelaData of escuelas) {
      const exists = await this.escuelaRepository.findOne({ 
        where: { nombreEscuela: escuelaData.nombreEscuela } 
      });
      
      if (!exists) {
        const escuela = this.escuelaRepository.create(escuelaData);
        await this.escuelaRepository.save(escuela);
        this.logger.log(`✅ Escuela creada: ${escuelaData.nombreEscuela}`);
      } else {
        this.logger.log(`⏭️  Escuela ya existe: ${escuelaData.nombreEscuela}`);
      }
    }
  }

  private async seedDependencias(): Promise<void> {
    const dependencias = [
      { nombre: 'Dirección Académica' },
      { nombre: 'Dirección Administrativa' },
      { nombre: 'Biblioteca' },
      { nombre: 'Registro Central' },
      { nombre: 'Bienestar Universitario' },
    ];

    for (const depData of dependencias) {
      const exists = await this.dependenciaRepository.findOne({ 
        where: { nombre: depData.nombre } 
      });
      
      if (!exists) {
        const dependencia = this.dependenciaRepository.create(depData);
        await this.dependenciaRepository.save(dependencia);
        this.logger.log(`✅ Dependencia creada: ${depData.nombre}`);
      } else {
        this.logger.log(`⏭️  Dependencia ya existe: ${depData.nombre}`);
      }
    }
  }

  private async seedAdminUser(email: string, password: string): Promise<void> {
    const exists = await this.usuarioRepository.findOne({ 
      where: { email } 
    });
    
    if (exists) {
      this.logger.warn(`⚠️ Usuario admin ya existe: ${email}`);
      return;
    }

    // Buscar rol Administrador
    const adminRol = await this.rolRepository.findOne({ 
      where: { nombreRol: 'Administrador' } 
    });

    if (!adminRol) {
      throw new Error('Rol Administrador no encontrado');
    }

    // Encriptar contraseña
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(password, salt);

    const adminUser = this.usuarioRepository.create({
      nombre: 'Admin',
      apellido: 'Sistema',
      email,
      password: hashedPassword,
      rol: adminRol,
      esActivo: true,
    });

    await this.usuarioRepository.save(adminUser);
    
    this.logger.log(`✅ Usuario administrador creado:`);
    this.logger.log(`   📧 Email: ${email}`);
    this.logger.log(`   🔑 Contraseña: ${password}`);
    this.logger.log(`   ⚠️ Cambia esta contraseña después del primer login!`);
  }

  // Método para limpiar datos de seed (solo desarrollo)
  async clearSeedData(): Promise<void> {
    this.logger.warn('⚠️ Eliminando datos de seed...');
    
    try {
      // Eliminar usuarios admin
      await this.usuarioRepository.delete({ 
        email: 'admin@upla.edu.pe' 
      });
      
      this.logger.log('✅ Datos de seed eliminados');
    } catch (error) {
      this.logger.error('❌ Error eliminando datos:', error);
      throw error;
    }
  }
}
