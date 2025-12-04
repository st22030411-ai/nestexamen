import { IsString, IsBoolean, IsNotEmpty, Length, Matches, IsOptional } from 'class-validator';

export class CreateCategoryDto {
    @IsNotEmpty({ message: 'El nombre de la categoria no puede ir vacio' })
    @IsString({ message: 'El nombre de la categoria solo debe contener letras' })
    @Length(5, 20, { message: 'El nombre de la categoria no debe ser mayor que 10 ni menor que 20' })
    @Matches(/^[a-zA-Z0-9]+$/, { message: 'El nombre de la categoria solo debe contener numeros y letras' })
    name: string;

    //Campo opcional 
    @IsOptional()
    @IsBoolean({ message: 'El campo debe ser solo true o false' })
    isActive?: boolean;
}
