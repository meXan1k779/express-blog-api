import { NotFoundError } from "../errors/NotFoundError";
import { UnprocessableError } from "../errors/UnprocessableError";
import { asyncHandler } from "../middleware/asyncHandler";
import { CreateArticleDto, filterSchema, UpdateArticleDto } from "../schemas/article.schema";
import { idParamsSchema } from "../schemas/user.schema";
import service from '../services/article.service';
import userService from '../services/user.service';
import { Request } from 'express';

const getOne = asyncHandler(async (req: Request, res) => {
  const { id } = idParamsSchema.parse(req.params)
  const article = await service.get(id);
  res.json(article);
});

const getAll = asyncHandler(async (req: Request, res) => {
  const filters = filterSchema.parse(req.query)
  const articles = await service.getAll(filters)
  res.json(articles)
})

const create = asyncHandler(async (req: Request<{}, unknown, CreateArticleDto>, res) => {
  const authorId = req.body.authorId
  try {
    await userService.get(authorId)
  } catch (err) {
    if (err instanceof NotFoundError) {
      throw new UnprocessableError(`Автор c id ${authorId}`)
    }
    throw err
  }

  const article = await service.create(req.body)
  res.status(201).json(article)
})

const update = asyncHandler(async (req: Request<{}, unknown, UpdateArticleDto>, res) => {
  const { id } = idParamsSchema.parse(req.params)
  const article = await service.update(id, req.body)
  res.json(article)
})

const remove = asyncHandler(async (req, res) => {
  const { id } = idParamsSchema.parse(req.params)
  await service.remove(id)
  res.status(204).end();
});


export default { getOne, getAll, create, update, remove }