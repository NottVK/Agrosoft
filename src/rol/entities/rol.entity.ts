import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('rol')
export class Rol {
  @PrimaryGeneratedColumn({ name: 'id_rol' })
  id: number;

  @Column()
  nombre_rol: string;

  @Column()
  descripcion: string;

  @Column({ default: 'active' })
  estado: string;
}