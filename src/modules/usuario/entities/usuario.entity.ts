import { Comunicado } from "../../comunicados/entities/comunicado.entity";
import { Dependencia } from "../../dependencia/entities/dependencia.entity";
import { Escuela } from "../../escuela/entities/escuela.entity";
import { Rol } from "../../rol/entities/rol.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, RelationId, UpdateDateColumn } from "typeorm";

@Entity({name:'Usuario'})
export class Usuario {
    @PrimaryGeneratedColumn()
    id:number;

    @Column({nullable:false})
    nombre:string;

    @Column({nullable:false})
    apellido:string;

    @Column({nullable:false, unique:true})
    email:string;

    @Column({nullable:false})
    password:string;

    @ManyToOne(()=>Rol, rol=>rol.usuarios, {nullable:false})
    @JoinColumn({name:'rolId'})
    rol:Rol;

    @Column({ name: 'rolId', nullable: false }) // ← ¡AGREGA ESTO!
    rolId:number;

    /* @RelationId((usuario:Usuario)=>usuario.rol)
    rolId:number;
     */

    @ManyToOne(()=>Escuela, escuela=>escuela.usuarios, {nullable:true})
    @JoinColumn({name:'escuelaId'})
    escuela:Escuela;

    @Column({ name: 'escuelaId', nullable: true }) // ← ¡AGREGA ESTO!
    escuelaId:number;

    /* 
    @RelationId((usuario:Usuario)=>usuario.escuela)
    escuelaId:number; */    
    

    @ManyToOne(()=>Dependencia, dependencia=>dependencia.usuarios, {nullable:true})
    @JoinColumn({name:'dependenciaId'})
    dependencia:Dependencia;

    @Column({ name: 'dependenciaId', nullable: true }) // ← ¡AGREGA ESTO!
    dependenciaId:number;
/* 
    @RelationId((usuario:Usuario)=>usuario.dependencia)
    dependenciaId:number; */

    

    @Column({ type: 'varchar', length: 255, nullable: true })
    currentHashedRefreshToken?: string | null; //guarda en la base ded datos

    @Column({nullable:true})
    oficina:string;

    @Column({ type: 'boolean', default: true })
    esActivo: boolean;

    @OneToMany(()=>Comunicado, comunicado=>comunicado.autor)
    comunicados:Comunicado[];

    @CreateDateColumn({ type:'datetime' })
    createdAt: Date;

    @UpdateDateColumn({ type: 'datetime' })
    updatedAt: Date;
}
