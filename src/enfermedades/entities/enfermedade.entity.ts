import { Column, PrimaryGeneratedColumn, Entity, OneToMany } from "typeorm";
import { Incidencia } from "../../incidencias/entities/incidencia.entity";


@Entity()
    export class Enfermedade {
        @PrimaryGeneratedColumn()
        id: number; 

        @Column()
        nombre: string

        @Column()
        gradoDano: string; 
    
    // Relación entre enfermedad e incidencia 

    @OneToMany(() => Incidencia, incidencia => incidencia.enfermedade)
    incidencias: Incidencia[]; 
    }
