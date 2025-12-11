/* import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { HomeService } from './home.service';
import { CreateHomeDto } from './dto/create-home.dto';

@Controller('home')
export class HomeController {
  constructor(private readonly homeService: HomeService) {}

  @Post()
  create(@Body() dto: CreateHomeDto) {
    return this.homeService.create(dto);
  }

  @Get()
  findAll() {
    return this.homeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.homeService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: number, @Body() dto: CreateHomeDto) {
    return this.homeService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.homeService.remove(+id);
  }
} */

import { 
  Controller, Post, UseInterceptors, UploadedFile, 
  Body, Get, Param, Patch, Delete 
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

import { HomeService } from './home.service';
import { CreateHomeDto } from './dto/create-home.dto';
import { UpdateHomeDto } from './dto/update-home.dto';

@Controller('home')
export class HomeController {
  constructor(private readonly homeService: HomeService) {}

  // 🔵 CREAR CON IMAGEN
  @Post()
  @UseInterceptors(
    FileInterceptor('imagen', {
      storage: diskStorage({
        destination: './uploads/home',
        filename: (req, file, callback) => {
          const ext = extname(file.originalname);
          const fileName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
          callback(null, fileName);
        },
      }),

      fileFilter: (req, file, callback) => {
        const allowed = /jpg|jpeg|png|webp|gif/;
        if (!file.originalname.match(allowed)) {
          return callback(new Error('Solo imágenes permitidas'), false);
        }
        callback(null, true);
      },
    }),
  )
  async create(
    @Body() dto: CreateHomeDto,
    @UploadedFile() imagen: Express.Multer.File,
  ) {
    return this.homeService.createWithImage(dto, imagen);
  }

  @Get()
  findAll() {
    return this.homeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.homeService.findOne(+id);
  }

  // 🔵 ACTUALIZAR IMAGEN SOLA
  @Patch(':id/imagen')
  @UseInterceptors(
    FileInterceptor('imagen', {
      storage: diskStorage({
        destination: './uploads/home',
        filename: (req, file, callback) => {
          const ext = extname(file.originalname);
          const fileName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
          callback(null, fileName);
        },
      }),
      fileFilter: (req, file, callback) => {
        const allowed = /jpg|jpeg|png|webp|gif/;
        if (!file.originalname.match(allowed)) {
          return callback(new Error('Solo imágenes permitidas'), false);
        }
        callback(null, true);
      },
    }),
  )
  async actualizarImagen(
    @Param('id') id: number,
    @UploadedFile() imagen: Express.Multer.File,
  ) {
    return this.homeService.updateImage(id, imagen);
  }

  // 🔵 ACTUALIZAR DATOS (sin imagen)
    /* @Patch(':id')
    async update(
      @Param('id') id: number,
      @Body() dto: CreateHomeDto,
    ) {
      return this.homeService.update(+id, dto);
    } */
   @Patch(':id')
  async update(
    @Param('id') id: number,
    @Body() dto: UpdateHomeDto, // Cambia CreateHomeDto → UpdateHomeDto
  ) {
    return this.homeService.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.homeService.remove(+id);
  }

}

