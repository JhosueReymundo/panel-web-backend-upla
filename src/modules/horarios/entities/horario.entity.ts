import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: 'Horario' })
export class Horario {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, nullable: false })
  nombre: string;

  // Guarda solo la ruta del archivo
  @Column({ name: 'archivo_pdf', length: 255, nullable: true })
  archivoPdf: string;

  @Column({ type: 'boolean', default: true })
  esVisible: boolean;

  @CreateDateColumn({type:'datetime'})
  createdAt: Date;

  @UpdateDateColumn({type:'datetime'})
  updatedAt: Date;
}

