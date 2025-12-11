import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Producto } from './producto.entity';

@Entity({ name: 'producto_caracteristica' })
export class ProductoCaracteristica {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: false })
  productoId: number;

  @Column({ length: 500, nullable: false })
  descripcion: string;

  @Column({ default: 0 })
  orden: number;

  @ManyToOne(() => Producto, producto => producto.caracteristicas, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'productoId' })
  producto: Producto;
}