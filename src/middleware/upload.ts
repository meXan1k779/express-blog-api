import multer from 'multer';

const ALLOWED = ['image/jpeg', 'image/png', 'image/webp'];

export const uploadImage = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024, files: 1 },   // 2 МБ, один файл
  fileFilter: (_req, file, cb) => {
    cb(null, ALLOWED.includes(file.mimetype));         // false = файл молча пропущен
  },
}).single('avatar');