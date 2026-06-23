import { Injectable } from '@nestjs/common';
import { CreateEnfermedadeDto } from './dto/create-enfermedade.dto';
import { UpdateEnfermedadeDto } from './dto/update-enfermedade.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Enfermedade } from './entities/enfermedade.entity';

@Injectable()
export class EnfermedadesService {

  constructor(
    @InjectRepository(Enfermedade)
    private readonly enfermedadesRepository: Repository<Enfermedade>
  ) {}

  async create(createEnfermedadeDto: CreateEnfermedadeDto) {
    const enfermedade = this.enfermedadesRepository.create(createEnfermedadeDto); 
    return await this.enfermedadesRepository.save(enfermedade); 
  }

  findAll() {
    return this.enfermedadesRepository.find();
  }

  findOne(id: number) {
    return this.enfermedadesRepository.findOneBy({id});
  }

  async update(id: number, updateEnfermedadeDto: UpdateEnfermedadeDto) {
    await this.enfermedadesRepository.update(id, updateEnfermedadeDto); 
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.enfermedadesRepository.delete(id); 
    return { message: 'Enfermedad eliminada correctamente'};
  }
}
