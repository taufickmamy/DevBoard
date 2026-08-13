import {
  Body,
  Controller,
  Get,
  Patch,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';
import { avatarUploadOptions } from './avatar-upload';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('me')
  async findMe(@CurrentUser('id') id: string) {
    return this.prisma.user.findUnique({
      where: { id },
      select: { id: true, email: true, name: true, role: true, avatarUrl: true, createdAt: true },
    });
  }

  @Patch('me')
  @UseInterceptors(FileInterceptor('avatar', avatarUploadOptions))
  async updateMe(
    @CurrentUser('id') id: string,
    @Body() dto: UpdateProfileDto,
    @UploadedFile() avatar?: Express.Multer.File,
  ) {
    const data: { name?: string; avatarUrl?: string } = {};
    if (dto.name !== undefined && dto.name.trim() !== '') {
      data.name = dto.name.trim();
    }
    if (avatar) {
      data.avatarUrl = `/api/uploads/${avatar.filename}`;
    }

    return this.prisma.user.update({
      where: { id },
      data,
      select: { id: true, email: true, name: true, role: true, avatarUrl: true, createdAt: true },
    });
  }
}
