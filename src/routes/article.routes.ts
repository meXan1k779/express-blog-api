import { Router } from "express";
import { validateBody } from "../middleware/validateBody";
import ctrl from '../controllers/articles.controller'
import { createArticleSchema, updateArticleSchema } from "../schemas/article.schema";

export const router = Router()

router.get('/', ctrl.getAll)
router.get('/:id', ctrl.getOne)
router.post('/', validateBody(createArticleSchema), ctrl.create)
router.patch('/:id', validateBody(updateArticleSchema), ctrl.update)
router.delete('/:id', ctrl.remove)