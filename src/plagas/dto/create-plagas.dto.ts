import { IsString, IsNotEmpty, IsInt } from "class-validator";


export class CreatePlagasDto {

    @IsString()
    @IsNotEmpty()
    nombre: string; 

    @IsString()
    @IsNotEmpty()
    gradoDano: string; 

    // Incidencias 
    @IsInt()
    @IsNotEmpty()
    incidenciaId: number;

}
