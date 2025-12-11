// src/modules/servicios/entities/servicio-detalle.entity.ts
import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  CreateDateColumn, 
  UpdateDateColumn,
  ManyToOne,
  JoinColumn
} from 'typeorm';
import { Servicio } from './servicio.entity';

@Entity('servicio_detalles')
export class ServicioDetalle {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'text' })
  detalle: string;

  @Column({ type: 'int', default: 0 })
  orden: number;

  // Relación muchos a uno con servicio
  @ManyToOne(() => Servicio, servicio => servicio.detalles, {
    onDelete: 'CASCADE' // Si eliminas servicio, se eliminan sus detalles
  })
  @JoinColumn({ name: 'servicioId' })
  servicio: Servicio;

  @Column({ type: 'int' })
  servicioId: number;

  @CreateDateColumn({ type: 'datetime' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'datetime' })
  updatedAt: Date;
}