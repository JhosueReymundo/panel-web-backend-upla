import { Module } from '@nestjs/common';
import { ProductoService } from './productos.service';
import { ProductoController } from './productos.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Producto } from './entities/producto.entity';
import { ProductoCaracteristica } from './entities/producto-caracteristica.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Producto, ProductoCaracteristica])],
  controllers: [ProductoController],
  providers: [ProductoService],
})
export class ProductosModule {}
