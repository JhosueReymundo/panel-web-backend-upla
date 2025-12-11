import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from './entities/producto.entity';
import { ProductoCaracteristica } from './entities/producto-caracteristica.entity';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';


@Injectable()
export class ProductoService {
  constructor(
    @InjectRepository(Producto)
    private readonly productoRepository: Repository<Producto>,

    @InjectRepository(ProductoCaracteristica)
    private readonly caracteristicaRepository: Repository<ProductoCaracteristica>,
  ) {}

  // =======================================
  // 🟢 CREAR PRODUCTO
  // =======================================
  async create(dto: CreateProductoDto) {
  const { caracteristicas, ...dataProducto } = dto;

  // Crear producto básico
  const producto = this.productoRepository.create(dataProducto);
  const guardado = await this.productoRepository.save(producto);

  // Crear características si vienen
  if (caracteristicas?.length) {
    const nuevas = caracteristicas.map((c, i) =>
      this.caracteristicaRepository.create({
        descripcion: c,
        orden: i,
        productoId: guardado.id,
      }),
    );

    await this.caracteristicaRepository.save(nuevas);
  }

  return this.findOne(guardado.id);
}


  // =======================================
  // 🔵 LISTAR TODO
  // =======================================
  async findAll() {
    return await this.productoRepository.find({
      relations: ['caracteristicas'],
      order: { orden: 'ASC' },
    });
  }

  // =======================================
  // 🟣 GET ONE
  // =======================================
  async findOne(id: number) {
    const producto = await this.productoRepository.findOne({
      where: { id },
      relations: ['caracteristicas'],
    });

    if (!producto) throw new NotFoundException('Producto no encontrado');

    return producto;
  }

  // =======================================
  // 🟡 ACTUALIZAR PRODUCTO
  // =======================================
  async update(id: number, dto: UpdateProductoDto) {
    const producto = await this.findOne(id);

    // Actualizar datos simples
    Object.assign(producto, dto);

    await this.productoRepository.save(producto);

    // Si vienen características actualizarlas inteligentemente
    if (dto.caracteristicas) {
      await this.updateCaracteristicasInteligente(id, dto.caracteristicas);
    }

    return this.findOne(id);
  }

  // =======================================
  // 🔥 ELIMINAR PRODUCTO
  // =======================================
  async remove(id: number) {
    const producto = await this.findOne(id);
    await this.productoRepository.remove(producto);
    return { ok: true, message: 'Producto eliminado' };
  }

  // =======================================
  // 🧠 LÓGICA INTELIGENTE DE CARACTERÍSTICAS
  // =======================================
  private async updateCaracteristicasInteligente(
    productoId: number,
    caracteristicasDto: any[],
  ) {
    // Traer las actuales
    const actuales = await this.caracteristicaRepository.find({
      where: { productoId },
    });

    const idsDelRequest = caracteristicasDto
      .filter(c => c.id)
      .map(c => c.id);

    // ========= 1️⃣ ELIMINAR LAS QUE YA NO VENGAN
    const paraEliminar = actuales.filter(
      car => !idsDelRequest.includes(car.id),
    );

    if (paraEliminar.length > 0) {
      await this.caracteristicaRepository.remove(paraEliminar);
    }

    // ========= 2️⃣ RECORRER LAS QUE VIENEN EN EL DTO
    for (let i = 0; i < caracteristicasDto.length; i++) {
      const carDto = caracteristicasDto[i];

      // ---- ACTUALIZAR
      if (carDto.id) {
        const existente = await this.caracteristicaRepository.findOne({
          where: { id: carDto.id, productoId },
        });

        if (existente) {
          existente.descripcion = carDto.descripcion ?? existente.descripcion;
          existente.orden = carDto.orden ?? existente.orden ?? i;

          await this.caracteristicaRepository.save(existente);
        }
      }
      // ---- CREAR NUEVA
      else {
        const nueva = this.caracteristicaRepository.create({
          descripcion: carDto.descripcion,
          orden: carDto.orden ?? i,
          productoId,
        });

        await this.caracteristicaRepository.save(nueva);
      }
    }
  }
}
