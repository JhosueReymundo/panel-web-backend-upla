import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rol } from './entities/rol.entity';
import { CreateRolDto } from './dto/create-rol.dto';
import { UpdateRolDto } from './dto/update-rol.dto';

@Injectable()
export class RolService {
  constructor(
    @InjectRepository(Rol)
    private rolRepo: Repository<Rol>,
  ) {}

  async create(createRolDto: CreateRolDto) {
    const rol = this.rolRepo.create(createRolDto);
    return await this.rolRepo.save(rol);
  }

  async findAll() {
    return await this.rolRepo.find({
      relations: ['usuarios'],
    });
  }

  async findOne(id: number) {
    const rol = await this.rolRepo.findOne({
      where: { id },
      relations: ['usuarios'],
    });

    if (!rol) {
      throw new NotFoundException(`Rol con id ${id} no existe`);
    }

    return rol;
  }

  async update(id: number, updateRolDto: UpdateRolDto) {
    const rol = await this.findOne(id);
    const updated = Object.assign(rol, updateRolDto);
    return await this.rolRepo.save(updated);
  }

  async remove(id: number) {
    const rol = await this.findOne(id);
    return await this.rolRepo.remove(rol);
  }
}
