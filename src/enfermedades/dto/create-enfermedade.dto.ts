import { IsString } from "class-validator";


export class CreateEnfermedadeDto {

    @IsString()
    nombre:string;

    @IsString()
    gradoDano: string; 
}
