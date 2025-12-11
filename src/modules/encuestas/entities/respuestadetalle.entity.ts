import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Respuesta } from "./respuesta.entity";
import { Pregunta } from "./pregunta.entity";
import { Opcion } from "./opcion.entity";

@Entity({ name: 'RespuestaDetalle' })
export class RespuestaDetalle {

  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Respuesta, respuesta => respuesta.detalles, {onDelete: 'CASCADE'})
  @JoinColumn({ name: 'respuesta_id' })
  respuesta: Respuesta;

  @Column({name:'respuesta_id'})
  respuesta_id:number;

  @ManyToOne(() => Pregunta, pregunta=>pregunta.respuestadetalles, {onDelete: 'CASCADE'})
  @JoinColumn({ name: 'pregunta_id' })
  pregunta: Pregunta;

  @Column({name:'pregunta_id'})
  pregunta_id:number;

  @ManyToOne(() => Opcion, opcion=>opcion.respuestadetalles, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'opcion_id' })
  opcion: Opcion | null;

  @Column({name:'opcion_id', nullable:true})
  opcion_id:number | null;

  @Column({ type: 'text', nullable: true })
  texto: string | null;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  valor_numerico: number | null;
}
