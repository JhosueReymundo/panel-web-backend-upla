import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Pregunta } from "./pregunta.entity";
import { Respuesta } from "./respuesta.entity";


export enum EstadoEncuesta {
  BORRADOR = 'borrador',
  ACTIVA = 'activa',
  CERRADA = 'cerrada'
}

@Entity({name:'Encuesta'})
export class Encuesta {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  fecha_creacion: Date;

  @Column({ type: 'datetime', nullable: true })
  fecha_inicio: Date;

  @Column({ type: 'datetime', nullable: true })
  fecha_fin: Date;

  @Column({ default: false })
  esVisible: boolean;

  @Column({
    type: 'enum',
    enum: EstadoEncuesta,
    default: EstadoEncuesta.BORRADOR
  })
  estado: EstadoEncuesta;

  @OneToMany(() => Pregunta, pregunta => pregunta.encuesta, {cascade: true, onDelete: 'CASCADE'})
  preguntas: Pregunta[];

  @OneToMany(()=>Respuesta, respuesta=>respuesta.encuesta)
  respuestas:Respuesta[];
}

