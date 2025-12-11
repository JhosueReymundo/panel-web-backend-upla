/* import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateHomeDto } from './dto/create-home.dto';
import { UpdateHomeDto } from './dto/update-home.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Home } from './entities/home.entity';
import { Repository } from 'typeorm';

@Injectable()
export class HomeService {

  constructor(@InjectRepository(Home) 
  private readonly homeRepo:Repository<Home>,){}

  async create(dto: CreateHomeDto):Promise<Home> {
    const home=this.homeRepo.create(dto);
    return this.homeRepo.save(home);
  }

  async findAll():Promise<Home[]> {
    return this.homeRepo.find();
  }

  async findOne(id: number):Promise<Home> {
    const item= await this.homeRepo.findOne({where:{id}});
    if(!item) throw new NotFoundException('No existe el registro')
    return item;
  }

  async update(id: number, dto: CreateHomeDto):Promise<Home> {
    const item= await this.findOne(id);

    Object.assign(item, dto);
    return this.homeRepo.save(item);
  }

  async remove(id: number):Promise<void> {
    const item= await this.findOne(id);
    await this.homeRepo.remove(item);
  }
}
 */

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';
import * as path from 'path';

import { Home } from './entities/home.entity';
import { CreateHomeDto } from './dto/create-home.dto';
import { UpdateHomeDto } from './dto/update-home.dto';

@Injectable()
export class HomeService {
  constructor(
    @InjectRepository(Home)
    private readonly homeRepo: Repository<Home>,
  ) {}

  async createWithImage(dto: CreateHomeDto, imagen: Express.Multer.File) {
    const data = {
      ...dto,
      imagenFondo: imagen ? `home/${imagen.filename}` : undefined,
    };

    const home = this.homeRepo.create(data);
    return await this.homeRepo.save(home);
  }

  findAll() {
    return this.homeRepo.find();
  }

  async findOne(id: number) {
    const item = await this.homeRepo.findOne({ where: { id } });
    if (!item) throw new NotFoundException('Registro no encontrado');
    return item;
  }

  // 🔵 ACTUALIZAR IMAGEN
  async updateImage(id: number, imagen: Express.Multer.File) {
    const item = await this.findOne(id);

    // Borrar imagen anterior
    if (item.imagenFondo) {
      const oldPath = path.join(process.cwd(), 'uploads', item.imagenFondo);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }

    item.imagenFondo = `home/${imagen.filename}`;

    return this.homeRepo.save(item);
  }

  // 🔵 Actualizar otros datos
  async update(id: number, dto: UpdateHomeDto) {
    const home = await this.findOne(id);
    Object.assign(home, dto);
    return this.homeRepo.save(home);
  }
  

  // 🔵 Eliminar Home + imagen
  async remove(id: number) {
    const item = await this.findOne(id);

    if (item.imagenFondo) {
      const filePath = path.join(process.cwd(), 'uploads', item.imagenFondo);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    return this.homeRepo.remove(item);
  }
}
