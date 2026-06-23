import {
  IsString,
  IsEmail,
  MinLength,
  IsOptional,
  Length,
  IsInt,
  IsPositive,
} from 'class-validator';

export class CreateUsuarioDto {
  @IsString()
  @Length(1, 100)
  nombre: string;

  @IsEmail()
  correo: string;

  @IsString()
  @MinLength(6)
  contraseña: string;

  @IsOptional()
  @IsString()
  estado?: string;

  @IsOptional()
  @IsString()
  @Length(7, 20)
  telefono?: string;

  @IsInt()
  @IsPositive()
  idRol: number;
}