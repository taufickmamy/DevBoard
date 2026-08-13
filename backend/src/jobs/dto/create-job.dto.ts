import { IsArray, IsEnum, IsString, MinLength } from 'class-validator';
import { ContractType } from '@prisma/client';

export class CreateJobDto {
  @IsString()
  @MinLength(3, { message: 'Le titre doit contenir au moins 3 caractères.' })
  title: string;

  @IsString()
  @MinLength(20, {
    message: 'La description doit contenir au moins 20 caractères.',
  })
  description: string;

  @IsString()
  @MinLength(2, { message: 'Le nom de l’entreprise est requis.' })
  company: string;

  @IsString()
  @MinLength(2, { message: 'La localisation est requise.' })
  location: string;

  @IsEnum(ContractType, { message: 'Type de contrat invalide.' })
  contractType: ContractType;

  @IsArray()
  @IsString({ each: true })
  tags: string[];
}
