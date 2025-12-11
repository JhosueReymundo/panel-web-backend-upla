import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from './entities/usuario.entity';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsuarioService {

  constructor(
    @InjectRepository(Usuario)
    private usuarioRepo: Repository<Usuario>,
  ) {}

  async create(createUsuarioDto: CreateUsuarioDto) {

    /* const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(createUsuarioDto.password, salt);
    const dto = { ...createUsuarioDto, password: hashed };
    console.log('DTO con password hasheado:', dto);

    const usuario = this.usuarioRepo.create(dto);
    console.log('Entidad creada:', usuario);
    return await this.usuarioRepo.save(usuario);   */
    const salt = await bcrypt.genSalt(10);
  const hashed = await bcrypt.hash(createUsuarioDto.password, salt);
  
  const usuarioData = {
    ...createUsuarioDto,
    password: hashed
  };
  
  console.log('🔍 Datos para guardar:', usuarioData);
  
  // Usar save directamente sin create()
  return await this.usuarioRepo.save(usuarioData);
  }

  async findAll() {
    return await this.usuarioRepo.find({
      relations: ['rol', 'escuela', 'dependencia'],
    });
  }

  async findOne(id: number) {
    const usuario = await this.usuarioRepo.findOne({
      where: { id },
      relations: ['rol', 'escuela', 'dependencia'],
    });

    if (!usuario) {
      throw new NotFoundException(`Usuario con id ${id} no existe`);
    }

    return usuario;
  }

   async findByEmail(email: string) {
    return await this.usuarioRepo.findOne({
      where: { email },
      relations: ['rol', 'escuela', 'dependencia'],
    });
  }

  async update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    const usuario = await this.findOne(id);

    if (updateUsuarioDto.password) {
      const salt = await bcrypt.genSalt(10);
      updateUsuarioDto.password = await bcrypt.hash(updateUsuarioDto.password, salt);
    }

    const updated = Object.assign(usuario, updateUsuarioDto);
    return await this.usuarioRepo.save(updated);
  }

  async remove(id: number) {
    const usuario = await this.findOne(id);
    return await this.usuarioRepo.remove(usuario);
  }

  // Guardar refresh token hasheado en la BD
  async setCurrentRefreshToken(hashedRefreshToken: string, userId: number) {
    await this.usuarioRepo.update(userId, { currentHashedRefreshToken: hashedRefreshToken });
  }

  // Quitar refresh token
  async removeRefreshToken(userId: number) {
    await this.usuarioRepo.update(userId, { currentHashedRefreshToken: null });
  }
}
