import { diskStorage } from 'multer';
import { BadRequestException } from '@nestjs/common';
import { extname } from 'path';

export const studentDocumentsMulterConfig = {
  storage: diskStorage({
    destination: './uploads/students/documents',
    filename: (req, file, cb) => {
      const name = file.originalname
        .replace(extname(file.originalname), '')
        .replace(/\s+/g, '_');

      const timestamp = Date.now();
      const ext = extname(file.originalname);

      cb(null, `${name}_${timestamp}${ext}`);
    },
  }),

  fileFilter: (req, file, cb) => {
    if (file.mimetype !== 'application/pdf') {
      return cb(new BadRequestException('Only PDF files are allowed'), false);
    }
    cb(null, true);
  },

  limits: {
    fileSize: 2 * 1024 * 1024, // 2MB
    files: 2,
  },
};
