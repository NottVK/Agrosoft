import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Exclude } from 'class-transformer';
import { Rol } from '../../rol/entities/rol.entity';

@Entity('usuario')
export class Usuario {
  @PrimaryGeneratedColumn({ name: 'id_usuario' })
  id: number;

  @Column({ type: 'varchar', length: 100 })
  nombre: string;

  @Column({ type: 'varchar', unique: true })
  correo: string;

  @Exclude()
  @Column({ type: 'varchar' })
  contraseña: string;

  @Column({ default: 'active' })
  estado: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  telefono: string;

  @ManyToOne(() => Rol)
  @JoinColumn({ name: 'id_rol' })
  rol: Rol;

  @Column({ name: 'id_rol' })
  idRol: number;
}