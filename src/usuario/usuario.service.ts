// usuario.service.ts
import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
  ConflictException,
  Logger,
} from '@nestjs/common';

import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';

import { InjectRepository } from '@nestjs/typeorm';

import { Usuario } from './entities/usuario.entity';

import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsuarioService {
  private readonly logger = new Logger(UsuarioService.name);

  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
  ) {}

  async create(createUsuarioDto: CreateUsuarioDto): Promise<Usuario> {
    try {
      const hashedPassword = await bcrypt.hash(createUsuarioDto.contraseña, 10);

      const usuario = this.usuarioRepository.create({
        ...createUsuarioDto,
        contraseña: hashedPassword,
      });

      return await this.usuarioRepository.save(usuario);
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async findAll(): Promise<Usuario[]> {
    return await this.usuarioRepository.find();
  }

  async findOne(id: number): Promise<Usuario> {
    const usuario = await this.usuarioRepository.findOneBy({ id });

    if (!usuario) {
      throw new NotFoundException(`Usuario con id ${id} no encontrado`);
    }

    return usuario;
  }

  async update(
    id: number,
    updateUsuarioDto: UpdateUsuarioDto,
  ): Promise<Usuario> {
    const dataToUpdate: Partial<Usuario> = { ...updateUsuarioDto };

    if (updateUsuarioDto.contraseña) {
      dataToUpdate.contraseña = await bcrypt.hash(
        updateUsuarioDto.contraseña,
        10,
      );
    }

    const usuario = await this.usuarioRepository.preload({
      id,
      ...dataToUpdate,
    });

    if (!usuario) {
      throw new NotFoundException(`Usuario con id ${id} no encontrado`);
    }

    try {
      await this.usuarioRepository.save(usuario);

      return usuario;
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async remove(id: number) {
    const usuario = await this.findOne(id);

    await this.usuarioRepository.remove(usuario);

    return {
      message: 'Usuario eliminado correctamente',
    };
  }

  private handleDBExceptions(error: any): never {
    this.logger.error(error);

    if (error.code === '23505') {
      throw new ConflictException('El correo ya está registrado');
    }

    throw new InternalServerErrorException('Error interno del servidor');
  }
}
