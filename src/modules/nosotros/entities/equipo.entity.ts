import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({name:'Equipo'})
export class Equipo {
    @PrimaryGeneratedColumn()
    id:number;

    @Column({length:255, nullable:false})
    nombre:string;

    @Column({length:255, nullable:false})
    cargo:string;

    @Column({length:255, nullable:false, unique:true})
    email:string;

    @Column({default:0})
    orden:number;

    @Column({default:true})
    esVisible:boolean;

    @CreateDateColumn({type:'datetime'})
    createdAt:Date;

    @UpdateDateColumn({type:'datetime'})
    uptatedAt: Date;
}




