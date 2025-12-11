import {Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFiles, ParseIntPipe, UploadedFile, Res,} from '@nestjs/common';
import { ComunicadosService } from './comunicados.service';
import { CreateComunicadoDto } from './dto/create-comunicado.dto';
import { UpdateComunicadoDto } from './dto/update-comunicado.dto';
import { FileFieldsInterceptor, FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('comunicados')
export class ComunicadosController {
  constructor(private readonly comunicadosService: ComunicadosService) {}

   // ========== CREAR COMUNICADO CON ARCHIVOS ==========
  @Post()
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'imagenPortada', maxCount: 1 },
      { name: 'archivosAdjuntos', maxCount: 5 },
    ], {
      storage: diskStorage({
        destination: (req, file, cb) => {
          // Separar imágenes y archivos en carpetas diferentes
          const carpeta = file.fieldname === 'imagenPortada' 
            ? './uploads/comunicados/images'
            : './uploads/comunicados/files';
          cb(null, carpeta);
        },
        filename: (req, file, cb) => {
          const ext = extname(file.originalname);
          const fileName = `${Date.now()}-${Math.round(Math.random() * 10000)}${ext}`;
          cb(null, fileName);
        },
      }),
      fileFilter: (req, file, cb) => {
        if (file.fieldname === 'imagenPortada') {
          // Solo imágenes para portada
          if (!file.originalname.match(/\.(jpg|jpeg|png|gif|webp)$/i)) {
            return cb(new Error('Solo se permiten imágenes (jpg, png, gif, webp)'), false);
          }
        }
        // Archivos adjuntos pueden ser cualquier tipo
        cb(null, true);
      },
    }),
  )
  async create(
    @Body() dto: CreateComunicadoDto,
    @UploadedFiles() files: { 
      imagenPortada?: Express.Multer.File[], 
      archivosAdjuntos?: Express.Multer.File[] 
    },
  ) {
    const imagenPortada = files?.imagenPortada?.[0];
    const archivosAdjuntos = files?.archivosAdjuntos;

    return this.comunicadosService.createWithFiles(dto, imagenPortada, archivosAdjuntos);
  }

  // ========== LISTAR TODOS (ADMIN) ==========
  @Get()
  findAll() {
    return this.comunicadosService.findAll();
  }

  // ========== LISTAR SOLO PUBLICADOS (PÚBLICO) ==========
  @Get('publicados')
  findPublicados() {
    return this.comunicadosService.findPublicados();
  }

  // ========== VER UNO ==========
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.comunicadosService.findOne(id);
  }

  // ========== INCREMENTAR VISTAS ==========
  @Patch(':id/vistas')
  incrementarVistas(@Param('id', ParseIntPipe) id: number) {
    return this.comunicadosService.incrementarVistas(id);
  }

  // ========== ACTUALIZAR DATOS (sin archivos) ==========
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateComunicadoDto,
  ) {
    return this.comunicadosService.update(id, updateDto);
  }

  // ========== ACTUALIZAR IMAGEN DE PORTADA ==========
  @Patch(':id/imagen-portada')
  @UseInterceptors(
    FileInterceptor('imagenPortada', {
      storage: diskStorage({
        destination: './uploads/comunicados/images',
        filename: (req, file, cb) => {
          const ext = extname(file.originalname);
          const fileName = `${Date.now()}-${Math.round(Math.random() * 10000)}${ext}`;
          cb(null, fileName);
        },
      }),
      fileFilter: (req, file, cb) => {
        if (!file.originalname.match(/\.(jpg|jpeg|png|gif|webp)$/i)) {
          return cb(new Error('Solo imágenes permitidas'), false);
        }
        cb(null, true);
      },
    }),
  )
  async actualizarImagenPortada(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile() imagen: Express.Multer.File,
  ) {
    return this.comunicadosService.actualizarImagenPortada(id, imagen);
  }

  // ========== AGREGAR ARCHIVOS ADJUNTOS ==========
  @Patch(':id/archivos')
  @UseInterceptors(
    FilesInterceptor('archivos', 5, {
      storage: diskStorage({
        destination: './uploads/comunicados/files',
        filename: (req, file, cb) => {
          const ext = extname(file.originalname);
          const fileName = `${Date.now()}-${Math.round(Math.random() * 10000)}${ext}`;
          cb(null, fileName);
        },
      }),
    }),
  )
  async agregarArchivos(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFiles() archivos: Express.Multer.File[],
  ) {
    return this.comunicadosService.agregarArchivos(id, archivos);
  }

  // ========== ELIMINAR UN ARCHIVO ADJUNTO ==========
  @Delete(':id/archivos/:index')
  async eliminarArchivo(
    @Param('id', ParseIntPipe) id: number,
    @Param('index', ParseIntPipe) index: number,
  ) {
    return this.comunicadosService.eliminarArchivo(id, index);
  }

  // ========== TOGGLE VISIBILIDAD ==========
  @Patch(':id/visibilidad')
  async toggleVisibilidad(
    @Param('id', ParseIntPipe) id: number,
    @Body('esVisible') esVisible: boolean,
  ) {
    return this.comunicadosService.toggleVisibilidad(id, esVisible);
  }

  

  // ========== VERIFICAR EXPIRACIONES MANUALMENTE ==========
  @Post('verificar-expiraciones')
  async verificarExpiraciones() {
    await this.comunicadosService.verificarExpiraciones();
    return { message: 'Verificación de expiraciones completada' };
  }

  // ========== ELIMINAR COMUNICADO ==========
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.comunicadosService.remove(id);
  }
}
