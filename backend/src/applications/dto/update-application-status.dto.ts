import { IsEnum } from 'class-validator';
import { ApplicationStatus } from '@prisma/client';

export class UpdateApplicationStatusDto {
  @IsEnum(ApplicationStatus, { message: 'Statut invalide.' })
  status: ApplicationStatus;
}
