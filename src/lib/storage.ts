import { unlink } from 'node:fs/promises';
import path from 'node:path';
import config from '../config';

// URL из задачи ('/uploads/abc.webp') → удалить файл с диска
export async function removeImageFile(url: string | undefined) {
  if (!url) return;                           // картинки не было — удалять нечего

  const fileName = path.basename(url);        // '/uploads/abc.webp' → 'abc.webp'
  const filePath = path.join(config.uploadsDir, fileName); // → '/Users/.../uploads/abc.webp'

  try {
    await unlink(filePath);
  } catch (e) {
    // файла уже нет — цель достигнута, это не ошибка
    if ((e as NodeJS.ErrnoException).code === 'ENOENT') return;

    // любая другая проблема (нет прав и т.п.) — запросу клиента это не мешает,
    // поэтому не роняем запрос, а пишем в лог, чтобы разработчик увидел
    console.error('Не удалось удалить файл', filePath, e);
  }
}