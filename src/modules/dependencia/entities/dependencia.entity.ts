import { Usuario } from "../../usuario/entities/usuario.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity({name:'Dependencia'})
export class Dependencia {
    @PrimaryGeneratedColumn()
    id:number;

    @Column({nullable:false})
    nombre:string;

    @OneToMany(()=>Usuario, usuario=>usuario.dependencia)
    usuarios:Usuario[];
}
