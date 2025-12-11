import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ProductoCaracteristica } from './producto-caracteristica.entity';


@Entity({ name: 'producto' })
export class Producto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 255, nullable: false })
  nombre: string;

  @Column({ type: 'text', nullable: false })
  descripcion: string;
  
  @Column({ 
    type: 'enum', 
    enum: ['Activo', 'En Desarrollo', 'En Mantenimiento', 'Descontinuado'],
    default: 'Activo'
  })
  estado: string;

  @Column({ length: 50, default: 'v1.0.0' })
  version: string;

  @Column({ length: 100, default: '' })
  usuarios: string;

  @Column({ length: 50, default: '🚀' })
  icono: string;
  
  @Column({length: 500, nullable: true, default: null })
  enlace: string;

  @Column({ default: 0 })
  orden: number;

  @Column({ default: true })
  esVisible: boolean;

  @CreateDateColumn({type:'datetime'})
  createdAt: Date;

  @UpdateDateColumn({type:'datetime'})
  updatedAt: Date;

  @OneToMany(() => ProductoCaracteristica, caracteristica => caracteristica.producto, { cascade: true })
  caracteristicas: ProductoCaracteristica[];
}