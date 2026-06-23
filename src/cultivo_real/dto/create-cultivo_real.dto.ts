// create-cultivo_real.dto.ts
import {
  IsDateString,
  IsNumber,
  IsOptional,
  IsString,
  IsInt,
  IsPositive,
} from 'class-validator';

export class CreateCultivoRealDto {
  @IsDateString()
  startDate: Date;

  @IsNumber()
  area: number;

  @IsOptional()
  @IsString()
  status?: string;

  @IsInt()
  @IsPositive()
  idCultivoBase: number;

  @IsInt()
  @IsPositive()
  idUsuario: number;
}