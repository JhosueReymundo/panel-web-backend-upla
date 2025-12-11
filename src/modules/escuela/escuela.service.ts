import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Escuela } from './entities/escuela.entity';
import { CreateEscuelaDto } from './dto/create-escuela.dto';
import { UpdateEscuelaDto } from './dto/update-escuela.dto';

@Injectable()
export class EscuelaService {
  constructor(
    @InjectRepository(Escuela)
    private readonly escuelaRepository: Repository<Escuela>,
  ) {}

  // CREATE
  async create(createEscuelaDto: CreateEscuelaDto): Promise<Escuela> {
    const escuela = this.escuelaRepository.create(createEscuelaDto);
    return await this.escuelaRepository.save(escuela);
  }

  // FIND ALL
  async findAll(): Promise<Escuela[]> {
    return await this.escuelaRepository.find();
  }

  // FIND ONE
  async findOne(id: number): Promise<Escuela> {
    const escuela = await this.escuelaRepository.findOne({ where: { id } });

    if (!escuela) {
      throw new NotFoundException(`Escuela con id ${id} no existe`);
    }

    return escuela;
  }

  // UPDATE
  async update(id: number, updateEscuelaDto: UpdateEscuelaDto): Promise<Escuela> {
    const escuela = await this.findOne(id); // reutiliza findOne para validar existencia

    const updated = Object.assign(escuela, updateEscuelaDto);
    return await this.escuelaRepository.save(updated);
  }

  // DELETE
  async remove(id: number): Promise<void> {
    const result = await this.escuelaRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Escuela con id ${id} no existe`);
    }
  }
}

