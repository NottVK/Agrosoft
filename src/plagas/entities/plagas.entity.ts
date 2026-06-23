import { IsNotEmpty } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn, ManyToOne } from "typeorm";
import { Incidencia } from "../../incidencias/entities/incidencia.entity";


@Entity()
export class Plagas {
    @PrimaryGeneratedColumn()
    id: number; 

    @Column()
    @IsNotEmpty()
    nombre: string;

    @Column()
    @IsNotEmpty()
    gradoDano: string; 

    // Relación entre plaga e incidencia 

    @ManyToOne(() => Incidencia, (incidencia) => incidencia.plagas)
    incidencia: Incidencia;
}
