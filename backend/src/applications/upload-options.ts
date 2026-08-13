import { mkdirSync } from 'fs';
import { join, extname } from 'path';
import { randomUUID } from 'crypto';
import { BadRequestException } from '@nestjs/common';
import { diskStorage } from 'multer';
import type { Request } from 'express';
import type { FileFilterCallback } from 'multer';

const UPLOADS_DIR = join(process.cwd(), 'uploads');
const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx'];
export const MAX_FILE_SIZE = 5 * 1024 * 1024;

mkdirSync(UPLOADS_DIR, { recursive: true });

export const applicationUploadOptions = {
  storage: diskStorage({
    destination: UPLOADS_DIR,
    filename: (_req: Request, file: Express.Multer.File, cb) => {
      const ext = extname(file.originalname).toLowerCase();
      cb(null, `${Date.now()}-${randomUUID()}${ext}`);
    },
  }),
  fileFilter: (_req: Request, file: Express.Multer.File, cb: FileFilterCallback) => {
    const ext = extname(file.originalname).toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      cb(
        new BadRequestException(
          'Format de fichier non accepté : seuls PDF, DOC et DOCX sont autorisés.',
        ),
      );
      return;
    }
    cb(null, true);
  },
  limits: { fileSize: MAX_FILE_SIZE },
};
