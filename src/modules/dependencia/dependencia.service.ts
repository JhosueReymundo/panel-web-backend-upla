import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Dependencia } from './entities/dependencia.entity';
import { CreateDependenciaDto } from './dto/create-dependencia.dto';
import { UpdateDependenciaDto } from './dto/update-dependencia.dto';

@Injectable()
export class DependenciaService {
  constructor(
    @InjectRepository(Dependencia)
    private dependenciaRepo: Repository<Dependencia>,
  ) {}

  async create(createDependenciaDto: CreateDependenciaDto) {
    const dependencia = this.dependenciaRepo.create(createDependenciaDto);
    return await this.dependenciaRepo.save(dependencia);
  }

  async findAll() {
    return await this.dependenciaRepo.find({
      relations: ['usuarios'],
    });
  }

  async findOne(id: number) {
    const dep = await this.dependenciaRepo.findOne({
      where: { id },
      relations: ['usuarios'],
    });

    if (!dep) {
      throw new NotFoundException(`Dependencia con id ${id} no existe`);
    }
    return dep;
  }

  async update(id: number, updateDependenciaDto: UpdateDependenciaDto) {
    const dep = await this.findOne(id);
    const updated = Object.assign(dep, updateDependenciaDto);
    return this.dependenciaRepo.save(updated);
  }

  async remove(id: number) {
    const dep = await this.findOne(id);
    return await this.dependenciaRepo.remove(dep);
  }
}
