// cultivo_real.entity.ts
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { Usuario } from '../../usuario/entities/usuario.entity';

@Entity('cultivo_real')
export class CultivoReal {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('date', { name: 'start_date' })
  startDate: Date;

  @Column('float')
  area: number;

  @Column({ default: 'activo' })
  status: string;

 // @ManyToOne(() => CultivoBase, { eager: false })
 // @JoinColumn({ name: 'id_cultivo_base' })
 // cultivoBase: CultivoBase;

  //@Column({ name: 'id_cultivo_base' })
  //idCultivoBase: number;

  @ManyToOne(() => Usuario, { eager: false })
  @JoinColumn({ name: 'id_usuario' })
  usuario: Usuario;

  @Column({ name: 'id_usuario' })
  idUsuario: number;
}