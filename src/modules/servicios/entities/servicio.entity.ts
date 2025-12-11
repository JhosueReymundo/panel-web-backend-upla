// src/modules/servicios/entities/servicio.entity.ts
import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  CreateDateColumn, 
  UpdateDateColumn,
  OneToMany
} from 'typeorm';
import { ServicioDetalle } from './servicio-detalle.entity';


@Entity('servicios')
export class Servicio {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 200 })
  titulo: string;

  @Column({ type: 'text' })
  descripcion: string;

  @Column({ type: 'varchar', length: 50 })
  icono: string; // 💻, 🏢, 🔐, etc.

  @Column({ type: 'int', default: 0 })
  orden: number; // Para ordenar en la UI

  @Column({ type: 'boolean', default: true })
  esVisible: boolean;

  // Relación uno a muchos con detalles
  @OneToMany(() => ServicioDetalle, detalle => detalle.servicio, {
    cascade: true,
    eager: true // Carga automática de detalles
  })
  detalles: ServicioDetalle[];

  @CreateDateColumn({ type: 'datetime' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'datetime' })
  updatedAt: Date;
}