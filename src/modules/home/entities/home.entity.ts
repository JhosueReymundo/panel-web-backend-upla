import { Column, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({name:'HomeHero'})
export class Home {
    @PrimaryGeneratedColumn()
    id:number;

    @Column({length:255})
    titulo: string;
    
    @Column({length:255, nullable:true})
    subtitulo?:string;

    @Column({length:500, nullable:true})
    imagenFondo?:string;

    @Column({default:true})
    esVisible:boolean;

    @UpdateDateColumn({type:'datetime'})
    updatedAt: Date;

}

