import { Router } from "express";
import ctrl from '../controllers/articles.controller'
import { createArticleSchema, filterSchema, updateArticleSchema } from "../schemas/article.schema";
import { validate } from "../middleware/validate";
import { idParamsSchema } from "../schemas/common.schema";

export const router = Router()

router.get('/', validate({ query: filterSchema }), ctrl.getAll)
router.get('/:id', validate({ params: idParamsSchema }), ctrl.getOne)
router.post('/', validate({ body: createArticleSchema }), ctrl.create)
router.patch('/:id', validate({ body: updateArticleSchema, params: idParamsSchema }), ctrl.update)
router.delete('/:id', validate({ params: idParamsSchema }), ctrl.remove)