import { IsString, IsNumber,IsNotEmpty,Length } from "class-validator";
export class CreateArticuloDto {
        @IsString()
        @IsNotEmpty()
        @Length(3,10)
        nombre:string;
    
        @IsString()
        @Length(5,75)
        description:string;
    
        @IsNumber()
        @IsNotEmpty()
        precio:number;
    
        @IsNumber()
        @IsNotEmpty()
        stock: number;
}
