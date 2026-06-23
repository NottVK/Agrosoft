import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuarioModule } from './usuario/usuario.module';
import { CultivoRealModule } from './cultivo_real/cultivo_real.module';
import { RolModule } from './rol/rol.module';
import { TratamientoModule } from './tratamiento/tratamiento.module';
import { AccionCorrectivaModule } from './accion_correctiva/accion_correctiva.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT ?? '5432'),
      username: process.env.DB_USERNAME,
      password: process.env.PASSWORD,
      database: process.env.DATABASE,
      autoLoadEntities: true,
      synchronize: false,
    }),
    UsuarioModule,
    RolModule,
    CultivoRealModule,
    TratamientoModule,
    AccionCorrectivaModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}