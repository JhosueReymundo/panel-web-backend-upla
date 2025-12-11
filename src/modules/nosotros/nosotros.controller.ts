import {Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { NosotrosService } from './nosotros.service';
import { CreateEquipoDto } from './dto/create-equipo.dto';
import { UpdateEquipoDto } from './dto/update-equipo.dto';
import { CreateValorDto } from './dto/create-valor.dto';
import { UpdateValorDto } from './dto/update-valor.dto';
import { CreateMisionDto } from './dto/create-mision.dto';
import { UpdateMisionDto } from './dto/update-mision.dto';
import { CreateVisionDto } from './dto/create-vision.dto';
import { UpdateVisionDto } from './dto/update-vision.dto';

@Controller('nosotros')
export class NosotrosController {
  constructor(private readonly nosotrosService: NosotrosService) {}

  // ENDPOINTS PARA EQUIPO
  
  @Get('equipo')
  findAllEquipo() {
    return this.nosotrosService.findAllEquipo();
  }

  @Get('equipo/:id')
  findOneEquipo(@Param('id', ParseIntPipe) id: number) {
    return this.nosotrosService.findOneEquipo(id);
  }

  @Post('equipo')
  createEquipo(@Body() createEquipoDto: CreateEquipoDto) {
    return this.nosotrosService.createEquipo(createEquipoDto);
  }

  @Patch('equipo/:id')
  updateEquipo(
    @Param('id', ParseIntPipe) id: number, 
    @Body() updateEquipoDto: UpdateEquipoDto
  ) {
    return this.nosotrosService.updateEquipo(id, updateEquipoDto);
  }

  @Delete('equipo/:id')
  removeEquipo(@Param('id', ParseIntPipe) id: number) {
    return this.nosotrosService.removeEquipo(id);
  }


  // ENDPOINTS PARA VALORES
 
  @Get('valores')
  findAllValores() {
    return this.nosotrosService.findAllValor();
  }

  @Get('valores/:id')
  findOneValor(@Param('id', ParseIntPipe) id: number) {
    return this.nosotrosService.findOneValor(id);
  }

  @Post('valores')
  createValor(@Body() createValorDto: CreateValorDto) {
    return this.nosotrosService.createValor(createValorDto);
  }

  @Patch('valores/:id')
  updateValor(
    @Param('id', ParseIntPipe) id: number, 
    @Body() updateValorDto: UpdateValorDto
  ) {
    return this.nosotrosService.updateValor(id, updateValorDto);
  }

  @Delete('valores/:id')
  removeValor(@Param('id', ParseIntPipe) id: number) {
    return this.nosotrosService.removeValor(id);
  }

  // ENDPOINTS PARA MISIÓN

  @Get('misiones')
  findAllMisiones() {
    return this.nosotrosService.findAllMisiones();
  }

  @Get('mision/active')
  findActiveMision() {
    return this.nosotrosService.findActiveMision();
  }

  @Get('mision/:id')
  findOneMision(@Param('id', ParseIntPipe) id: number) {
    return this.nosotrosService.findOneMision(id);
  }

  @Post('mision')
  createMision(@Body() createMisionDto: CreateMisionDto) {
    return this.nosotrosService.createMision(createMisionDto);
  }

  @Patch('mision/:id')
  updateMision(
    @Param('id', ParseIntPipe) id: number, 
    @Body() updateMisionDto: UpdateMisionDto
  ) {
    return this.nosotrosService.updateMision(id, updateMisionDto);
  }

  @Patch('mision/:id/activate')
  activateMision(@Param('id', ParseIntPipe) id: number) {
    return this.nosotrosService.setActiveMision(id);
  }

  @Delete('mision/:id')
  removeMision(@Param('id', ParseIntPipe) id: number) {
    return this.nosotrosService.removeMision(id);
  }

  // ENDPOINTS PARA VISIÓN

  @Get('visiones')
  findAllVisiones() {
    return this.nosotrosService.findAllVisiones();
  }

  @Get('vision/active')
  findActiveVision() {
    return this.nosotrosService.findActiveVision();
  }

  @Get('vision/:id')
  findOneVision(@Param('id', ParseIntPipe) id: number) {
    return this.nosotrosService.findOneVision(id);
  }

  @Post('vision')
  createVision(@Body() createVisionDto: CreateVisionDto) {
    return this.nosotrosService.createVision(createVisionDto);
  }

  @Patch('vision/:id')
  updateVision(
    @Param('id', ParseIntPipe) id: number, 
    @Body() updateVisionDto: UpdateVisionDto
  ) {
    return this.nosotrosService.updateVision(id, updateVisionDto);
  }

  @Patch('vision/:id/activate')
  activateVision(@Param('id', ParseIntPipe) id: number) {
    return this.nosotrosService.setActiveVision(id);
  }

  @Delete('vision/:id')
  removeVision(@Param('id', ParseIntPipe) id: number) {
    return this.nosotrosService.removeVision(id);
  }
}