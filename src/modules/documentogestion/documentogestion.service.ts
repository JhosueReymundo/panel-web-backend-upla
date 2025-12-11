import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Documentogestion } from './entities/documentogestion.entity';
import { CreateDocumentogestionDto } from './dto/create-documentogestion.dto';
import { UpdateDocumentogestionDto } from './dto/update-documentogestion.dto';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class DocumentogestionService {
  constructor(
    @InjectRepository(Documentogestion)
    private readonly repo: Repository<Documentogestion>,
  ) {}

  async create(dto: CreateDocumentogestionDto) {
    const documento = this.repo.create(dto);
    return await this.repo.save(documento);
  }

  findAll() {
    return this.repo.find({ 
      /* where: { esActivo: true }, */
      order: { orden: 'ASC' }
    });
  }

  async findOne(id: number) {
    const doc = await this.repo.findOne({ where: { id } });
    if (!doc) throw new NotFoundException('Documento no encontrado');
    return doc;
  }

  /** Obtener ruta física del archivo para descargar */
  async getArchivoPath(id: number) {
    const doc = await this.findOne(id);
    if (!doc.archivoPdf) throw new NotFoundException('No tiene archivo');
    return path.join(process.cwd(), 'uploads', doc.archivoPdf);
  }

  /** Actualizar PDF */
  async actualizarArchivo(id: number, archivo: Express.Multer.File) {
    const documento = await this.findOne(id);

    // Borrar archivo anterior si existe
    if (documento.archivoPdf) {
      const oldPath = path.join(process.cwd(), 'uploads', documento.archivoPdf);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }

    // Guardar nuevo archivo
    documento.archivoPdf = `documents/${archivo.filename}`;
    return this.repo.save(documento);
  }

  async update(id: number, updateDto: UpdateDocumentogestionDto) {
    const documento = await this.findOne(id);
    Object.assign(documento, updateDto);
    return this.repo.save(documento);
  }

  async remove(id: number) {
    const documento = await this.findOne(id);
    
    // Borrar archivo al eliminar
    if (documento.archivoPdf) {
      const filePath = path.join(process.cwd(), 'uploads', documento.archivoPdf);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    return this.repo.remove(documento);
  }

  /** Crear con archivo */
  async createWithFile(dto: CreateDocumentogestionDto, archivo: Express.Multer.File) {
    const documentoData = {
      ...dto,
      archivoPdf: archivo ? `documents/${archivo.filename}` : undefined  
    };
    
    const documento = this.repo.create(documentoData);
    return await this.repo.save(documento);
  }
}