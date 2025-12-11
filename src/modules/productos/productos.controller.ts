import {Controller, Get, Post, Patch, Delete, Param, Body, ParseIntPipe,} from '@nestjs/common';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { ProductoService } from './productos.service';

@Controller('productos')
export class ProductoController {
  constructor(private readonly productoService: ProductoService) {}

  // ============================
  // 🟢 CREAR PRODUCTO
  // ============================
  @Post()
  create(@Body() dto: CreateProductoDto) {
    return this.productoService.create(dto);
  }

  // ============================
  // 🔵 LISTAR TODO
  // ============================
  @Get()
  findAll() {
    return this.productoService.findAll();
  }

  // ============================
  // 🟣 GET ONE
  // ============================
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.productoService.findOne(id);
  }

  // ============================
  // 🟡 UPDATE (ACTUALIZA PRODUCTO + CARACTERÍSTICAS)
  // ============================
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateProductoDto,
  ) {
    return this.productoService.update(id, dto);
  }

  // ============================
  // 🔥 ELIMINAR PRODUCTO
  // ============================
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.productoService.remove(id);
  }

  @Patch(':id/caracteristicas')
    updateCaracteristicas(
      @Param('id', ParseIntPipe) id: number,
      @Body() caracteristicas: any[],
    ) {
      return this.productoService['updateCaracteristicasInteligente'](
        id,
        caracteristicas,
      );
  }

}
