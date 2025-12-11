import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Encuesta } from "./encuesta.entity";
import { Opcion } from "./opcion.entity";
import { RespuestaDetalle } from "./respuestadetalle.entity";

export enum TipoPregunta {
  ABIERTA = 'abierta',
  OPCION = 'opcion',
  NUMERICA = 'numerica'
}

@Entity({ name: 'Pregunta' })
export class Pregunta {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Encuesta, encuesta => encuesta.preguntas, {onDelete: 'CASCADE'})
  @JoinColumn({ name: 'encuesta_id' })
  encuesta: Encuesta;

  @Column({name:'encuesta_id'})
  encuesta_id:number;  

  @Column({ type: 'text' })
  texto: string;

  @Column({
    type: 'enum',
    enum: TipoPregunta
  })
  tipo: TipoPregunta;

  @Column({ default: 0, nullable:true})
  orden: number;

  /* @Column({ default: false })
  requerido: boolean;
 */
  @OneToMany(() => Opcion, opcion => opcion.pregunta, {cascade: true, onDelete: 'CASCADE'})
  opciones: Opcion[];

  @OneToMany(()=>RespuestaDetalle, respuestadetalle=>respuestadetalle.pregunta, {onDelete: 'CASCADE'})
  respuestadetalles:RespuestaDetalle[];

}