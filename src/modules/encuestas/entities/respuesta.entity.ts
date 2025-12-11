import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Encuesta } from "./encuesta.entity";
import { Escuela } from "../../escuela/entities/escuela.entity";
import { RespuestaDetalle } from "./respuestadetalle.entity";


export enum CicloEnum {
  I = 'I',
  II = 'II',
  III = 'III',
  IV = 'IV',
  V = 'V',
  VI = 'VI',
  VII = 'VII',
  VIII = 'VIII',
  IX = 'IX',
  X = 'X'
}


@Entity({ name: 'Respuesta' })
export class Respuesta {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Encuesta, encuesta=>encuesta.respuestas, {onDelete: 'CASCADE'})
  @JoinColumn({ name: 'encuesta_id' })
  encuesta: Encuesta;

  @Column({name:'encuesta_id'})
  encuesta_id:number

  @Column()
  email: string;

  @Column()
  codigo_estudiante: string;

  @ManyToOne(()=>Escuela, escuela=>escuela.respuestas, {nullable:false})
  @JoinColumn({name:'escuelaId'})
  escuela:Escuela;

  @Column({ name: 'escuelaId', nullable: false })
  escuelaId:number;

  @Column({
    type: 'enum',
    enum: CicloEnum
  })
  ciclo: CicloEnum;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  creado_en: Date;

  @OneToMany(() => RespuestaDetalle, det => det.respuesta, {cascade: true, onDelete: 'CASCADE'})
  detalles: RespuestaDetalle[];
}
