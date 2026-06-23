import { IsEnum, IsOptional, IsString, IsDateString } from "class-validator";
import { TipoIncidencia } from "../entities/incidencia.entity";


export class CreateIncidenciaDto {

    @IsEnum(TipoIncidencia, { message: 'El tipo debe de ser plaga o enfermedad'})
    tipo: TipoIncidencia;

    @IsString()
    @IsOptional()
    descripcion: string;

    @IsString()
    gravedad: string;

    @IsString()
    estado: string;

    @IsDateString()
    @IsOptional()
    fecha: Date;
}