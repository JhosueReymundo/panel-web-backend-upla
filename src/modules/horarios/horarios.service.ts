import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Horario } from './entities/horario.entity';
import * as fs from 'fs';
import * as path from 'path';
import { CreateHorarioDto } from './dto/create-horario.dto';
import { UpdateHorarioDto } from './dto/update-horario.dto';

@Injectable()
export class HorariosService {

  constructor(
    @InjectRepository(Horario)
    private readonly repo: Repository<Horario>,
  ) {}

  async create(dto: CreateHorarioDto) {
    const horario = this.repo.create(dto);
    return await this.repo.save(horario);
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const h = await this.repo.findOne({ where: { id } });
    if (!h) throw new NotFoundException('Horario no encontrado');
    return h;
  }

  /** obtener ruta física del archivo para descargar */
  async getArchivoPath(id: number) {
    const h = await this.findOne(id);
    if (!h.archivoPdf) throw new NotFoundException('No tiene archivo');
    return path.join(process.cwd(), 'uploads', h.archivoPdf);
  }

  /** actualizar PDF */
  async actualizarArchivo(id: number, archivo: Express.Multer.File) {
    const horario = await this.findOne(id);

    // borrar archivo anterior
    if (horario.archivoPdf) {
      const oldPath = path.join(process.cwd(), 'uploads', horario.archivoPdf);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }

    // guardar nuevo
    horario.archivoPdf = `horarios/${archivo.filename}`;
    return this.repo.save(horario);
  }

  async update(id:number, updateDto: UpdateHorarioDto){
    const horario= await this.findOne(id);
    Object.assign(horario, updateDto);
    return this.repo.save(horario);
  }

  async remove(id: number) {
    const horario = await this.findOne(id);
    
    // borrar archivo al eliminar
    if (horario.archivoPdf) {
      const filePath = path.join(process.cwd(), 'uploads', horario.archivoPdf);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    return this.repo.remove(horario);
  }

  async createWithFile(dto:CreateHorarioDto, archivo: Express.Multer.File){
    const horarioData={
      ...dto,
      archivoPdf: archivo ? `horarios/${archivo.filename}` : undefined 
    };

    const horario=this.repo.create(horarioData);
    return this.repo.save(horario);
  }
}

