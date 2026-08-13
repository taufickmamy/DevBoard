import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateApplicationStatusDto } from './dto/update-application-status.dto';
import type { ApplicationFiles } from './applications.controller';

@Injectable()
export class ApplicationsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    candidateId: string,
    jobId: string,
    files?: ApplicationFiles,
  ) {
    const job = await this.prisma.job.findUnique({ where: { id: jobId } });
    if (!job) {
      throw new NotFoundException('Offre introuvable.');
    }
    if (job.status === 'CLOSED') {
      throw new BadRequestException(
        'Cette offre est actuellement indisponible : les candidatures sont fermées.',
      );
    }

    const existing = await this.prisma.application.findUnique({
      where: { jobId_candidateId: { jobId, candidateId } },
    });
    if (existing) {
      throw new BadRequestException(
        'Vous avez déjà postulé à cette offre.',
      );
    }

    const resume = files?.resume?.[0];
    if (!resume) {
      throw new BadRequestException('Le CV (fichier PDF) est obligatoire.');
    }

    const resumeUrl = `/api/uploads/${resume.filename}`;
    const coverLetterUrl = files?.coverLetter?.[0]
      ? `/api/uploads/${files.coverLetter[0].filename}`
      : undefined;

    return this.prisma.application.create({
      data: {
        jobId,
        candidateId,
        resumeUrl,
        coverLetterUrl,
        status: 'APPLIED',
      },
      include: { job: true },
    });
  }

  findMyApplications(candidateId: string) {
    return this.prisma.application.findMany({
      where: { candidateId },
      include: {
        job: {
          include: {
            recruiter: { select: { id: true, name: true, email: true } },
          },
        },
      },
      orderBy: { appliedAt: 'desc' },
    });
  }

  findRecruiterApplications(recruiterId: string) {
    return this.prisma.application.findMany({
      where: { job: { recruiterId } },
      include: {
        job: true,
        candidate: { select: { id: true, name: true, email: true } },
      },
      orderBy: { appliedAt: 'desc' },
    });
  }

  async updateStatus(
    applicationId: string,
    recruiterId: string,
    dto: UpdateApplicationStatusDto,
  ) {
    const application = await this.prisma.application.findUnique({
      where: { id: applicationId },
      include: { job: true },
    });
    if (!application) {
      throw new NotFoundException('Candidature introuvable.');
    }

    if (application.job.recruiterId !== recruiterId) {
      throw new ForbiddenException(
        'Seul le recruteur propriétaire de l’offre peut modifier ce statut.',
      );
    }

    return this.prisma.application.update({
      where: { id: applicationId },
      data: { status: dto.status },
      include: { job: true },
    });
  }
}
