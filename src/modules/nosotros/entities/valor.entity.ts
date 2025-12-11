import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({name:'Valor'})
export class Valor{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({length:255, nullable:false})
    titulo:string;

    @Column({type:'text', nullable:false})
    descripcion:string;

    @Column({length:50, nullable:false})
    icono:string;

    @Column({default:0})
    orden:number;

    @Column({default:true})
    isVisible:boolean;

    @CreateDateColumn({type:'datetime'})
    createdAt:Date;
    
    @UpdateDateColumn({type:'datetime'})
    uptatedAt: Date;
}