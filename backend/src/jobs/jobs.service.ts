import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateJobDto } from './dto/create-job.dto';
import { QueryJobsDto } from './dto/query-jobs.dto';
import { UpdateJobStatusDto } from './dto/update-job-status.dto';

@Injectable()
export class JobsService {
  constructor(private readonly prisma: PrismaService) {}

  create(recruiterId: string, dto: CreateJobDto) {
    return this.prisma.job.create({
      data: {
        title: dto.title,
        description: dto.description,
        company: dto.company,
        location: dto.location,
        contractType: dto.contractType,
        tags: dto.tags.map((tag) => tag.trim().toLowerCase()),
        recruiterId,
      },
      include: {
        recruiter: { select: { id: true, name: true, email: true } },
      },
    });
  }

  async findAll(query: QueryJobsDto) {
    const { search, contractType, location, tags, page = 1, limit = 10 } = query;

    const where: Prisma.JobWhereInput = { status: 'ACTIVE' };

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { company: { contains: search, mode: 'insensitive' } },
        { tags: { has: search.trim().toLowerCase() } },
      ];
    }

    if (contractType) {
      where.contractType = contractType;
    }

    if (location) {
      where.location = { contains: location, mode: 'insensitive' };
    }

    if (tags) {
      const tagList = tags
        .split(',')
        .map((tag) => tag.trim().toLowerCase())
        .filter(Boolean);
      where.AND = tagList.map((tag) => ({ tags: { has: tag } }));
    }

    const [data, total] = await this.prisma.$transaction([
      this.prisma.job.findMany({
        where,
        include: {
          recruiter: { select: { id: true, name: true, email: true } },
          _count: { select: { applications: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.job.count({ where }),
    ]);

    return {
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const job = await this.prisma.job.findUnique({
      where: { id },
      include: {
        recruiter: { select: { id: true, name: true, email: true } },
        _count: { select: { applications: true } },
      },
    });
    if (!job) {
      throw new NotFoundException('Offre introuvable.');
    }
    return job;
  }

  findMine(recruiterId: string) {
    return this.prisma.job.findMany({
      where: { recruiterId },
      include: {
        _count: { select: { applications: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateStatus(id: string, recruiterId: string, dto: UpdateJobStatusDto) {
    const job = await this.prisma.job.findUnique({ where: { id } });
    if (!job) {
      throw new NotFoundException('Offre introuvable.');
    }
    if (job.recruiterId !== recruiterId) {
      throw new ForbiddenException(
        'Vous ne pouvez modifier que vos propres offres.',
      );
    }
    return this.prisma.job.update({
      where: { id },
      data: { status: dto.status },
      include: {
        recruiter: { select: { id: true, name: true, email: true } },
        _count: { select: { applications: true } },
      },
    });
  }

  async remove(id: string, recruiterId: string) {
    const job = await this.prisma.job.findUnique({ where: { id } });
    if (!job) {
      throw new NotFoundException('Offre introuvable.');
    }
    if (job.recruiterId !== recruiterId) {
      throw new ForbiddenException(
        'Vous ne pouvez supprimer que vos propres offres.',
      );
    }
    await this.prisma.job.delete({ where: { id } });
    return { message: 'Offre supprimée avec succès.' };
  }
}
