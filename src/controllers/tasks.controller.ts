import service from '../services/task.service'
import { asyncHandler } from '../middleware/asyncHandler'
import { Request } from 'express';
import { CreateTaskDto, idParamsSchema, listQuerySchema, UpdateTaskDto } from '../schemas/task.schema';
import { ValidationError } from '../errors/ValidationError';
import sharp from 'sharp';
import crypto from 'node:crypto';
import path from 'node:path';
import config from '../config';
import { writeFile } from 'node:fs/promises';
import { removeImageFile } from '../lib/storage';

const invalidFileFormaMessage = 'Нужен файл (jpeg, png, webp)'

const getOne = asyncHandler(async (req, res) => {
  const { id } = idParamsSchema.parse(req.params)
  const task = await service.getById(id); // вызвать логику
  res.json(task);                         // результат → в HTTP-ответ
});

const removeOne = asyncHandler(async (req, res) => {
  const { id } = idParamsSchema.parse(req.params)
  const task = await service.getById(id)
  await service.removeById(id)
  await removeImageFile(task.image)
  res.status(204).end();
});

const getAll = asyncHandler(async (req, res) => {
  const queryParams = listQuerySchema.parse(req.query)
  const tasks = await service.list(queryParams)
  res.json(tasks)
})

const updateOne = asyncHandler(async (req: Request<{ id: string }, unknown, UpdateTaskDto>, res) => {
  const { id } = idParamsSchema.parse(req.params)
  const task = await service.updateTask(id, req.body)
  res.json(task)
})

const createOne = asyncHandler(async (req: Request<{}, unknown, CreateTaskDto>, res) => {
  const task = await service.createTask(req.body)
  res
  .status(201)
  .location(`/api/tasks/${task.id}`)
  .json(task)
})

const uploadImage = asyncHandler(async (req, res) => {
  const { id } = idParamsSchema.parse(req.params)
  const task = await service.getById(id) // проверяем что задача вообще сущетствует
  const oldImage = task.image 

  if(!req.file){
    throw new ValidationError(invalidFileFormaMessage)
  }

  let file = null
  const fileName = `${crypto.randomUUID()}.webp`;

  try {

  file = await sharp(req.file.buffer)
    .resize(512, 512, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 80 })
    .toBuffer();

  } catch(e: unknown){
    throw new ValidationError(invalidFileFormaMessage)
  }

  await writeFile(path.join(config.uploadsDir, fileName), file)

  const fileUrl = `/uploads/${fileName}`

  await service.setImage(id, fileUrl)
  await removeImageFile(oldImage) 

  return res.status(201).json({fileUrl})
})

export default {getOne, removeOne, getAll, updateOne, createOne, uploadImage}