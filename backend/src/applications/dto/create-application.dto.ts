import { IsString, IsUUID } from 'class-validator';

export class CreateApplicationDto {
  @IsString()
  @IsUUID('4', { message: 'Identifiant de l’offre invalide.' })
  jobId: string;
}
