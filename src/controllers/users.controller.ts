import { asyncHandler } from "../middleware/asyncHandler";
import { CreateUserDto, idParamsSchema, UpdateUserDto } from "../schemas/user.schema";
import service from '../services/user.service';
import articleService from '../services/article.service';
import { Request } from 'express';

const getOne = asyncHandler(async (req: Request, res) => {
  const { id } = idParamsSchema.parse(req.params)
  const user = await service.get(id);
  res.json(user);
});

const getAll = asyncHandler(async (req: Request, res) => {
  // const queryParams = listQuerySchema.parse(req.query) TO DO
  const users = await service.getAll() // req => queryParams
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
  //   const user = await service.get(id)
  await service.remove(id)
  await articleService.detachAuthor(id)
  //   await removeImageFile(task.image)
  res.status(204).end();
});


export default { getOne, getAll, create, update, remove }