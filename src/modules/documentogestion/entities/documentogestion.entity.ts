import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({name:'DocumentoGestion'})
export class Documentogestion {
    @PrimaryGeneratedColumn()
    id:number;

    @Column({nullable:false})
    nombreDoc:string;

    @Column({type:'text', nullable:false})
    descripcion:string

    @Column({ name: 'archivo_pdf', length: 255, nullable: true })
    archivoPdf: string;

    @Column({ default: 0 })
    orden: number;

    @Column({ name: 'es_activo', default: true })
    esActivo: boolean;

    @CreateDateColumn({type:'datetime'})
    createdAt: Date;

    @UpdateDateColumn({type:'datetime'})
    updatedAt: Date;

}
