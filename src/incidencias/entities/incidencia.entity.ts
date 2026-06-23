import { Column, Entity, PrimaryGeneratedColumn, OneToMany, ManyToOne } from "typeorm";
import { Plagas } from "../../plagas/entities/plagas.entity";
import { Enfermedade } from "../../enfermedades/entities/enfermedade.entity";

export enum TipoIncidencia {
    PLAGA= 'plaga', 
    ENFERMEDAD= 'enfermedad',
}

@Entity()
export class Incidencia {
    @PrimaryGeneratedColumn()
    id: number; 

    @Column({ type: 'enum',
        enum: TipoIncidencia,
        default: TipoIncidencia.PLAGA})
    tipo: TipoIncidencia; 

    @Column()
    descripcion: string; 

    @Column()
    gravedad: string;

    @Column()
    estado: string; 

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP'})
    fecha: Date; 

    // Aqui para la relación se debe de colocar el lado inverso, como en plagas se puso de muchos a uno, aqui es de uno a muchos
    @OneToMany(() => Plagas, (plaga) => plaga.incidencia)
    plagas: Plagas[];

    // Relación entre incidencia y enfermedad 
    @ManyToOne(() => Enfermedade, (enfermedade) => enfermedade.incidencias)
    enfermedade: Enfermedade; 
}