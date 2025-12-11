import { Usuario } from "../../usuario/entities/usuario.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, RelationId, UpdateDateColumn } from "typeorm";

@Entity({name:'Comunicado'})
export class Comunicado {
    @PrimaryGeneratedColumn()
    id:number;

    @Column({nullable:false})
    titulo:string;

    @Column({type:'text', nullable:false})
    contenido:string;

    @Column({ type: 'varchar', length: 500, nullable: true })
    imagenPortada: string;

    @Column({ type: 'json', nullable: true })
    archivosAdjuntos: string[];

    @ManyToOne(()=>Usuario, usuario=>usuario.comunicados, {nullable:false})
    @JoinColumn({name:'autorId'})
    autor:Usuario;

    @Column({ name: 'autorId', nullable: false })  
    autorId: number;

    @Column({ type:'datetime', name: 'fecha_publicacion', nullable: true })
    fechaPublicacion: Date | null;

    @Column({ type:'datetime', name: 'fecha_expiracion', nullable: true })
    fechaExpiracion: Date | null ;

    @Column({ 
    type: 'enum', 
    enum: ['borrador', 'publicado', 'archivado'],
    default: 'borrador'
    })
    estado: string;

    @Column({ name: 'es_visible', default: true })
    esVisible: boolean;


    @Column({ type: 'int', default: 0 })
    vistas: number;

    @CreateDateColumn( {type:'datetime'})
    createdAt: Date;

    @UpdateDateColumn( {type:'datetime'})
    updatedAt: Date;

}
