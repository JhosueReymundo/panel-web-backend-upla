import { Usuario } from "../../usuario/entities/usuario.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity({name:'Rol'})
export class Rol {
    @PrimaryGeneratedColumn()
    id:number;

    @Column({nullable:false})
    nombreRol:string

    @OneToMany(()=>Usuario, usuario => usuario.rol)
    usuarios:Usuario[];

}
