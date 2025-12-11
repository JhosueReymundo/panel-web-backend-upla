import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Pregunta } from "./pregunta.entity";
import { RespuestaDetalle } from "./respuestadetalle.entity";

@Entity({ name: 'Opcion' })
export class Opcion {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Pregunta, pregunta => pregunta.opciones, {onDelete: 'CASCADE'})
  @JoinColumn({ name: 'pregunta_id' })
  pregunta: Pregunta;

  @Column({ name: 'pregunta_id' })
  pregunta_id:number;

  @Column()
  texto: string;

  @Column({ nullable: true })
  valor: string;

  @Column({ default: 0 })
  orden: number;

  @OneToMany(()=>RespuestaDetalle, respuestadetalle=>respuestadetalle.opcion, {onDelete: 'CASCADE'})
  respuestadetalles:RespuestaDetalle[];
}
