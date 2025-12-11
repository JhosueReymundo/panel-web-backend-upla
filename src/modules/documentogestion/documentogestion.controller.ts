import { 
  Controller, Get, Post, Body, Patch, Param, Delete, 
  UseInterceptors, UploadedFile, Res, ParseIntPipe 
} from '@nestjs/common';
import { Response } from 'express';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { DocumentogestionService } from './documentogestion.service';
import { CreateDocumentogestionDto } from './dto/create-documentogestion.dto';
import { UpdateDocumentogestionDto } from './dto/update-documentogestion.dto';

@Controller('documentogestion')
export class DocumentogestionController {
  constructor(private readonly documentogestionService: DocumentogestionService) {}

  // SUBIR NUEVO DOCUMENTO CON PDF
  @Post()
  @UseInterceptors(
    FileInterceptor('archivo', {
      storage: diskStorage({
        destination: './uploads/documents',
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
  
  async create(@Body() dto: CreateDocumentogestionDto, @UploadedFile() archivo: Express.Multer.File) {
    return this.documentogestionService.createWithFile(dto, archivo);
  }

  @Get()
  findAll() {
    return this.documentogestionService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.documentogestionService.findOne(id);
  }

  /** DESCARGAR PDF */
  @Get('descargar/:id')
  async descargar(@Param('id', ParseIntPipe) id: number, @Res() res: Response) {
    const archivoPath = await this.documentogestionService.getArchivoPath(id);
    return res.download(archivoPath);
  }

  /** ACTUALIZAR PDF */
  @Patch(':id/archivo')
  @UseInterceptors(
    FileInterceptor('archivo', {
      storage: diskStorage({
        destination: './uploads/documents',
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
    return this.documentogestionService.actualizarArchivo(id, archivo);
  }

  /** ACTUALIZAR DATOS (sin archivo) */
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number, 
    @Body() updateDto: UpdateDocumentogestionDto
  ) {
    return this.documentogestionService.update(id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.documentogestionService.remove(id);
  }
}