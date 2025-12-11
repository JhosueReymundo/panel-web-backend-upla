import { Usuario } from "../../usuario/entities/usuario.entity";
import { Column, Entity, JoinColumn, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Respuesta } from "../../encuestas/entities/respuesta.entity";

@Entity({name:'Escuela'})
export class Escuela {
    @PrimaryGeneratedColumn()
    id:number;

    @Column({nullable:false})
    nombreEscuela:string;

    @OneToMany(()=>Usuario, usuario=>usuario.escuela)
    usuarios:Usuario[];

    @OneToMany(()=>Respuesta, respuesta=>respuesta.escuela)
    respuestas:Respuesta[];
}


