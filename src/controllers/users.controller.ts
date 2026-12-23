import { asyncHandler } from "../middleware/asyncHandler";
import { CreateUserDto, idParamsSchema, UpdateUserDto } from "../schemas/user.schema";
import service from '../services/user.service';
import articleService from '../services/article.service';
import { Request } from 'express';
import { ValidationError } from "../errors/ValidationError";
import { writeFile } from 'node:fs/promises';
import sharp from "sharp";
import path from "node:path";
import config from "../config";
import { removeImageFile } from "../lib/storage";

const invalidFileFormaMessage = 'Нужен файл (jpeg, png, webp)'

const getOne = asyncHandler(async (req, res) => {
  const { id } = idParamsSchema.parse(req.params)
  const user = await service.get(id);
  res.json(user);
});

const getAll = asyncHandler(async (req, res) => {
  const users = await service.getAll()
  res.json(users)
})

const create = asyncHandler(async (req: Request<{}, unknown, CreateUserDto>, res) => {
  const user = await service.create(req.body)
  res.status(201).json(user)
})

const update = asyncHandler(async (req: Request<{}, unknown, UpdateUserDto>, res) => {
  const { id } = idParamsSchema.parse(req.params)
  const user = await service.update(id, req.body)
  res.json(user)
})

const remove = asyncHandler(async (req, res) => {
  const { id } = idParamsSchema.parse(req.params)
  const user = await service.get(id)
  await service.remove(id)
  await articleService.detachAuthor(id)
  await removeImageFile(user.avatarUrl)
  res.status(204).end();
});

const uploadAvatar = asyncHandler(async (req, res) => {
  const { id } = idParamsSchema.parse(req.params)
  const user = await service.get(id)
  const oldImage = user.avatarUrl

  if (!req.file) {
    throw new ValidationError(invalidFileFormaMessage)
  }

  let file = null
  const fileName = `${crypto.randomUUID()}.webp`;

  try {

    file = await sharp(req.file.buffer)
      .resize(256, 256, { fit: 'cover', position: 'centre' })
      .webp({ quality: 80 })
      .toBuffer();

  } catch (e: unknown) {
    throw new ValidationError(invalidFileFormaMessage)
  }

  await writeFile(path.join(config.uploadsDir, fileName), file)

  const fileUrl = `/uploads/${fileName}`

  const updated = await service.setAvatar(id, fileUrl)
  await removeImageFile(oldImage)

  return res.status(200).json(updated)
})


export default { getOne, getAll, create, update, remove, uploadAvatar }