import { Module } from '@nestjs/common';
import { AccionCorrectivaService } from './accion_correctiva.service';
import { AccionCorrectivaController } from './accion_correctiva.controller';
import { AccionCorrectiva } from './entities/accion_correctiva.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  controllers: [AccionCorrectivaController],
  providers: [AccionCorrectivaService],
  imports: [TypeOrmModule.forFeature([AccionCorrectiva])],
})
export class AccionCorrectivaModule {}
