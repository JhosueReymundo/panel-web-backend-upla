import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Equipo } from './entities/equipo.entity';
import { Mision } from './entities/mision.entity';
import { Vision } from './entities/vision.entity';
import { Valor } from './entities/valor.entity';
import { CreateValorDto } from './dto/create-valor.dto';
import { UpdateValorDto } from './dto/update-valor.dto';
import { CreateEquipoDto } from './dto/create-equipo.dto';
import { UpdateEquipoDto } from './dto/update-equipo.dto';
import { CreateMisionDto } from './dto/create-mision.dto';
import { UpdateMisionDto } from './dto/update-mision.dto';
import { CreateVisionDto } from './dto/create-vision.dto';
import { UpdateVisionDto } from './dto/update-vision.dto';

@Injectable()
export class NosotrosService {


  constructor(
  @InjectRepository(Equipo)
  private readonly equipoRepo:Repository<Equipo>,
  
  @InjectRepository(Mision)
  private readonly misionRepo:Repository<Mision>,

  @InjectRepository(Vision)
  private readonly visionRepo:Repository<Vision>,

  @InjectRepository(Valor)
  private readonly valorRepo:Repository<Valor>,
  ){}


  //Funciones CRUD para Equipos
  async findAllEquipo():Promise<Equipo[]>{
    return this.equipoRepo.find();
  }

  async findOneEquipo(id:number):Promise<Equipo>{
    const item=await this.equipoRepo.findOne({where:{id}});
    if(!item) throw new NotFoundException('No existe el registro');
    return item;
  }

  async createEquipo(createEquipoDTO:CreateEquipoDto):Promise<Equipo>{
    const equipo=this.equipoRepo.create(createEquipoDTO);
    return this.equipoRepo.save(equipo);
  }

  async updateEquipo(id:number, updateEquipoDTO:UpdateEquipoDto):Promise<Equipo>{
    const item= await this.findOneEquipo(id);
    Object.assign(item, updateEquipoDTO);
    return this.equipoRepo.save(item);
  }

  async removeEquipo(id:number):Promise<void>{
    const item= await this.findOneEquipo(id);
    await this.equipoRepo.remove(item);
  }


  //Funciones CRUD para Valores
  async findAllValor():Promise<Valor[]>{
    return this.valorRepo.find();
  }

  async findOneValor(id:number):Promise<Valor>{
    const item= await this.valorRepo.findOne({where:{id}});
    if(!item) throw new NotFoundException('No existe el registro');
    return item;
  }

  async createValor(createValorDTO:CreateValorDto):Promise<Valor>{
    const valor=this.valorRepo.create(createValorDTO);
    return this.valorRepo.save(valor);
  } 
 
  async updateValor(id: number, updateValorDTO:UpdateValorDto):Promise<Valor> {
    const item= await this.findOneValor(id);
    Object.assign(item, updateValorDTO);
    return this.valorRepo.save(item);
  }

  async removeValor(id: number):Promise<void> {
    const item= await this.findOneValor(id);
    await this.valorRepo.remove(item);
  }

  //Funciones CRUD PARA MISION

  async findAllMisiones(): Promise<Mision[]> {
  return await this.misionRepo.find({ 
    order: { updateAt: 'DESC' } 
  });
  }

  async findOneMision(id: number): Promise<Mision> {
    const mision = await this.misionRepo.findOne({ where: { id } });
    if (!mision) throw new NotFoundException('Misión no encontrada');
    return mision;
  }

  async findActiveMision(): Promise<Mision> {
    const mision = await this.misionRepo.findOne({ 
      where: { isActive: true } 
    });
    if (!mision) throw new NotFoundException('No hay misión activa');
    return mision;
  }

  async createMision(createMisionDto: CreateMisionDto): Promise<Mision> {
    const count = await this.misionRepo.count();
    const mision = this.misionRepo.create({
      ...createMisionDto,
      isActive: count === 0 
    });
    return await this.misionRepo.save(mision);
  }

  async updateMision(id: number, updateMisionDto: UpdateMisionDto): Promise<Mision> {
    const mision = await this.findOneMision(id);
    Object.assign(mision, updateMisionDto);
    return await this.misionRepo.save(mision);
  }


  async setActiveMision(id: number): Promise<Mision> {
    // Desactivar todas las misiones primero
    await this.misionRepo.update({}, { isActive: false });
    
    // Activar la misión seleccionada
    const mision = await this.findOneMision(id);
    mision.isActive = true;
    return await this.misionRepo.save(mision);
  }

  async removeMision(id: number): Promise<void> {
    const mision = await this.findOneMision(id);
    
    if (mision.isActive) {
      throw new BadRequestException('No se puede eliminar la misión activa');
    }
    
    await this.misionRepo.remove(mision);
  }

  // Funciones CRUD PARA VISION
  
  async findAllVisiones(): Promise<Vision[]> {
    return await this.visionRepo.find({ 
      order: { updateAt: 'DESC' } 
    });
  }

  async findOneVision(id: number): Promise<Vision> {
    const vision = await this.visionRepo.findOne({ where: { id } });
    if (!vision) throw new NotFoundException('Visión no encontrada');
    return vision;
  }

  async findActiveVision(): Promise<Vision> {
    const vision = await this.visionRepo.findOne({ 
      where: { isActive: true } 
    });
    if (!vision) throw new NotFoundException('No hay visión activa');
    return vision;
  }

  async createVision(createVisionDto: CreateVisionDto): Promise<Vision> {
    const count = await this.visionRepo.count();
    const vision = this.visionRepo.create({
      ...createVisionDto,
      isActive: count === 0
    });
    return await this.visionRepo.save(vision);
  }

  async updateVision(id: number, updateVisionDto: UpdateVisionDto): Promise<Vision> {
    const vision = await this.findOneVision(id);
    Object.assign(vision, updateVisionDto);
    return await this.visionRepo.save(vision);
  }

  async setActiveVision(id: number): Promise<Vision> {
    await this.visionRepo.update({}, { isActive: false });
    
    const vision = await this.findOneVision(id);
    vision.isActive = true;
    return await this.visionRepo.save(vision);
  }

  async removeVision(id: number): Promise<void> {
    const vision = await this.findOneVision(id);
    
    if (vision.isActive) {
      throw new BadRequestException('No se puede eliminar la visión activa');
    }
    
    await this.visionRepo.remove(vision);
  }
}
