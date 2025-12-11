import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({name:'Mision'})
export class Mision{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({type:'text', nullable:false})
    contenido:string;

    @Column({ default: false })
    isActive: boolean; 

    @CreateDateColumn({type:'datetime'})
    createdAt: Date;
    
    @UpdateDateColumn({type:'datetime'})
    updateAt:Date
}