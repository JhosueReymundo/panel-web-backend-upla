import { 
  Controller, Get, Post, Body, Patch, Param, Delete, 
  UseInterceptors, UploadedFile, Res,
  ParseIntPipe
} from '@nestjs/common';
import { Response } from 'express';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { HorariosService } from './horarios.service';
import { CreateHorarioDto } from './dto/create-horario.dto';
import { UpdateHorarioDto } from './dto/update-horario.dto';

@Controller('horarios')
export class HorariosController {
  constructor(private readonly horariosService: HorariosService) {}

  // SUBIR PDF
  @Post()
  @UseInterceptors(
    FileInterceptor('archivo', {
      storage: diskStorage({
        destination: './uploads/horarios',
        filename: (req, file, callback) => {
          const ext = extname(file.originalname);
          const fileName = `${Date.now()}-${Math.round(Math.random() * 1000)}${ext}`;
          callback(null, fileName);
        },
      }),
      fileFilter: (req, file, callback) => {
        if (!file.originalname.match(/\.pdf$/)) {
          return callback(new Error('Solo se permiten archivos PDF'), false);
        }
        callback(null, true);
      },
    }),
  )

 /*  async create(@Body() dto: CreateHorarioDto, @UploadedFile() archivo: Express.Multer.File) {
    if (archivo) {
      dto.archivoPdf = `horarios/${archivo.filename}`;
    }
    return this.horariosService.create(dto);
  } */

  async create(@Body() dto: CreateHorarioDto, @UploadedFile() archivo: Express.Multer.File) {
    return this.horariosService.createWithFile(dto, archivo);
  }

  @Get()
  findAll() {
    return this.horariosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.horariosService.findOne(id);
  }

  /** 
   * DESCARGAR PDF
   */
  @Get('descargar/:id')
  async descargar(@Param('id', ParseIntPipe) id: number, @Res() res: Response) {
    const archivoPath = await this.horariosService.getArchivoPath(id);
    return res.download(archivoPath);
  }

  /**  ACTUALIZAR PDF   */
  @Patch(':id/archivo')
  @UseInterceptors(
    FileInterceptor('archivo', {
      storage: diskStorage({
        destination: './uploads/horarios',
        filename: (req, file, callback) => {
          const ext = extname(file.originalname);
          const fileName = `${Date.now()}-${Math.round(Math.random() * 1000)}${ext}`;
          callback(null, fileName);
        },
      }),
      fileFilter: (req, file, callback) => {
        if (!file.originalname.match(/\.pdf$/)) {
          return callback(new Error('Solo PDF permitido'), false);
        }
        callback(null, true);
      },
    }),
  )
  async actualizarArchivo(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile() archivo: Express.Multer.File
  ) {
    return this.horariosService.actualizarArchivo(id, archivo);
  }

  /** ACTUALIZAR DATOS (sin archivo) */
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number, 
    @Body() updateDto: UpdateHorarioDto
  ) {
    return this.horariosService.update(id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.horariosService.remove(id);
  }
}
