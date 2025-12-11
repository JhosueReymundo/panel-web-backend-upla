import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateComunicadoDto } from './dto/create-comunicado.dto';
import { UpdateComunicadoDto } from './dto/update-comunicado.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThan, Repository } from 'typeorm';
import { Comunicado } from './entities/comunicado.entity';
import path from 'path';
import * as fs from 'fs';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class ComunicadosService {
  constructor(
    @InjectRepository(Comunicado)
    private readonly comunicadoRepo: Repository<Comunicado>,
  ) {}

  // ========== CREATE ==========
  async create(dto: CreateComunicadoDto) {
    const comunicado = this.comunicadoRepo.create(dto);
    return await this.comunicadoRepo.save(comunicado);
  }

  // ✅ CREAR CON IMAGEN Y ARCHIVOS
  async createWithFiles(
    dto: CreateComunicadoDto, 
    imagenPortada?: Express.Multer.File,
    archivosAdjuntos?: Express.Multer.File[]
  ) {
    const comunicadoData: any = { ...dto };

    // Guardar ruta de imagen de portada
    if (imagenPortada) {
      comunicadoData.imagenPortada = `comunicados/images/${imagenPortada.filename}`;
    }

    // Guardar rutas de archivos adjuntos
    if (archivosAdjuntos && archivosAdjuntos.length > 0) {
      comunicadoData.archivosAdjuntos = archivosAdjuntos.map(
        file => `comunicados/files/${file.filename}`
      );
    }

    const comunicado = this.comunicadoRepo.create(comunicadoData);
    return await this.comunicadoRepo.save(comunicado);
  }

  // ========== READ ==========
  async findAll() {
    return await this.comunicadoRepo.find({
      relations: ['autor', 'autor.escuela', 'autor.dependencia'],
      order: { createdAt: 'DESC' },
    });
  }

  // ✅ OBTENER SOLO PUBLICADOS Y VISIBLES (para frontend público)
  async findPublicados() {
    return await this.comunicadoRepo.find({
      where: { 
        esVisible: true,
        estado: 'publicado'
      },
      relations: ['autor', 'autor.escuela', 'autor.dependencia'],
      order: { fechaPublicacion: 'DESC' },
    });
  }

  async findOne(id: number) {
    const comunicado = await this.comunicadoRepo.findOne({
      where: { id },
      relations: ['autor', 'autor.escuela', 'autor.dependencia'],
    });

    if (!comunicado) {
      throw new NotFoundException(`Comunicado #${id} no encontrado`);
    }

    return comunicado;
  }

  // ✅ INCREMENTAR VISTAS
  async incrementarVistas(id: number) {
    const comunicado = await this.findOne(id);
    comunicado.vistas += 1;
    return await this.comunicadoRepo.save(comunicado);
  }

  // ========== UPDATE ==========
  async update(id: number, dto: UpdateComunicadoDto) {
    const comunicado = await this.findOne(id);
    Object.assign(comunicado, dto);
    return await this.comunicadoRepo.save(comunicado);
  }

  // ✅ ACTUALIZAR IMAGEN DE PORTADA
  async actualizarImagenPortada(id: number, imagen: Express.Multer.File) {
    const comunicado = await this.findOne(id);

    // Borrar imagen anterior si existe
    if (comunicado.imagenPortada) {
      const oldPath = path.join(process.cwd(), 'uploads', comunicado.imagenPortada);
      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }
    }

    // Guardar nueva imagen
    comunicado.imagenPortada = `comunicados/images/${imagen.filename}`;
    return await this.comunicadoRepo.save(comunicado);
  }

  // ✅ AGREGAR ARCHIVOS ADJUNTOS
  async agregarArchivos(id: number, archivos: Express.Multer.File[]) {
    const comunicado = await this.findOne(id);

    const nuevosArchivos = archivos.map(
      file => `comunicados/files/${file.filename}`
    );

    // Agregar a los archivos existentes
    const archivosActuales = comunicado.archivosAdjuntos || [];
    comunicado.archivosAdjuntos = [...archivosActuales, ...nuevosArchivos];

    return await this.comunicadoRepo.save(comunicado);
  }

  // ✅ ELIMINAR UN ARCHIVO ADJUNTO ESPECÍFICO
  async eliminarArchivo(id: number, archivoIndex: number) {
    const comunicado = await this.findOne(id);

    if (!comunicado.archivosAdjuntos || comunicado.archivosAdjuntos.length === 0) {
      throw new NotFoundException('No hay archivos adjuntos');
    }

    if (archivoIndex < 0 || archivoIndex >= comunicado.archivosAdjuntos.length) {
      throw new NotFoundException('Índice de archivo inválido');
    }

    // Obtener ruta del archivo a eliminar
    const archivoPath = comunicado.archivosAdjuntos[archivoIndex];
    const fullPath = path.join(process.cwd(), 'uploads', archivoPath);

    // Eliminar físicamente el archivo
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }

    // Remover del array
    comunicado.archivosAdjuntos.splice(archivoIndex, 1);

    return await this.comunicadoRepo.save(comunicado);
  }

  // ✅ TOGGLE VISIBILIDAD
  async toggleVisibilidad(id: number, esVisible: boolean) {
    const comunicado = await this.findOne(id);
    comunicado.esVisible = esVisible;
    return await this.comunicadoRepo.save(comunicado);
  }

  // ========== DELETE ==========
  async remove(id: number) {
    const comunicado = await this.findOne(id);

    // Borrar imagen de portada si existe
    if (comunicado.imagenPortada) {
      const imagenPath = path.join(process.cwd(), 'uploads', comunicado.imagenPortada);
      if (fs.existsSync(imagenPath)) {
        fs.unlinkSync(imagenPath);
      }
    }

    // Borrar archivos adjuntos si existen
    if (comunicado.archivosAdjuntos && comunicado.archivosAdjuntos.length > 0) {
      comunicado.archivosAdjuntos.forEach(archivo => {
        const archivoPath = path.join(process.cwd(), 'uploads', archivo);
        if (fs.existsSync(archivoPath)) {
          fs.unlinkSync(archivoPath);
        }
      });
    }

    return await this.comunicadoRepo.remove(comunicado);
  }

  // ========== CRON JOB: OCULTAR COMUNICADOS EXPIRADOS ==========
  // ✅ Se ejecuta todos los días a medianoche
  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async ocultarComunicadosExpirados() {
    const ahora = new Date();

    // Buscar comunicados que ya expiraron y están visibles
    const comunicadosExpirados = await this.comunicadoRepo.find({
      where: {
        fechaExpiracion: LessThan(ahora),
        esVisible: true,
      },
    });

    // Ocultar cada uno
    for (const comunicado of comunicadosExpirados) {
      comunicado.esVisible = false;
      await this.comunicadoRepo.save(comunicado);
    }

    if (comunicadosExpirados.length > 0) {
      console.log(`✅ ${comunicadosExpirados.length} comunicados ocultados por expiración`);
    }
  }

  // ✅ MÉTODO MANUAL PARA VERIFICAR EXPIRACIONES (opcional)
  async verificarExpiraciones() {
    return await this.ocultarComunicadosExpirados();
  }

  // ========== UTILIDADES ==========
  
  // ✅ OBTENER RUTA DE IMAGEN DE PORTADA
  async getImagenPath(id: number) {
    const comunicado = await this.findOne(id);
    if (!comunicado.imagenPortada) {
      throw new NotFoundException('No tiene imagen de portada');
    }
    return path.join(process.cwd(), 'uploads', comunicado.imagenPortada);
  }

  // ✅ OBTENER RUTA DE UN ARCHIVO ADJUNTO
  async getArchivoPath(id: number, archivoIndex: number) {
    const comunicado = await this.findOne(id);
    
    if (!comunicado.archivosAdjuntos || comunicado.archivosAdjuntos.length === 0) {
      throw new NotFoundException('No tiene archivos adjuntos');
    }

    if (archivoIndex < 0 || archivoIndex >= comunicado.archivosAdjuntos.length) {
      throw new NotFoundException('Índice de archivo inválido');
    }

    const archivoRelativo = comunicado.archivosAdjuntos[archivoIndex];
    return path.join(process.cwd(), 'uploads', archivoRelativo);
  }
}
