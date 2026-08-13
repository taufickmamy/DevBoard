import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { Role } from '@prisma/client';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { ApplicationsService } from './applications.service';
import { CreateApplicationDto } from './dto/create-application.dto';
import { UpdateApplicationStatusDto } from './dto/update-application-status.dto';
import { applicationUploadOptions } from './upload-options';

export interface ApplicationFiles {
  resume?: Express.Multer.File[];
  coverLetter?: Express.Multer.File[];
}

@Controller('applications')
@UseGuards(JwtAuthGuard)
export class ApplicationsController {
  constructor(private readonly applicationsService: ApplicationsService) {}

  @Post()
  @UseGuards(RolesGuard)
  @Roles(Role.CANDIDATE)
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'resume', maxCount: 1 },
        { name: 'coverLetter', maxCount: 1 },
      ],
      applicationUploadOptions,
    ),
  )
  create(
    @CurrentUser('id') candidateId: string,
    @Body() dto: CreateApplicationDto,
    @UploadedFiles() files: ApplicationFiles,
  ) {
    return this.applicationsService.create(candidateId, dto.jobId, files);
  }

  @Get('me')
  @UseGuards(RolesGuard)
  @Roles(Role.CANDIDATE)
  findMy(@CurrentUser('id') candidateId: string) {
    return this.applicationsService.findMyApplications(candidateId);
  }

  @Get('recruiter')
  @UseGuards(RolesGuard)
  @Roles(Role.RECRUITER)
  findForRecruiter(@CurrentUser('id') recruiterId: string) {
    return this.applicationsService.findRecruiterApplications(recruiterId);
  }

  @Patch(':id/status')
  @UseGuards(RolesGuard)
  @Roles(Role.RECRUITER)
  updateStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser('id') recruiterId: string,
    @Body() dto: UpdateApplicationStatusDto,
  ) {
    return this.applicationsService.updateStatus(id, recruiterId, dto);
  }
}
