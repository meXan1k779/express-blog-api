import { Router } from "express";
import ctrl from '../controllers/articles.controller'
import { createArticleSchema, filterSchema, updateArticleSchema } from "../schemas/article.schema";
import { validate } from "../middleware/validate";
import { idParamsSchema } from "../schemas/common.schema";

export const router = Router()

/**
 * @openapi
 * /v1/articles:
 *   get:
 *     summary: Получить все статьи
 *     tags: [Articles]
 *     parameters:
 *       - in: query
 *         name: author
 *         schema: { type: integer, minimum: 1 }
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *       - in: query
 *         name: status
 *         schema: { type: string, enum: [draft, published] }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, minimum: 1, maximum: 100, default: 10 }
 *       - in: query
 *         name: cursor
 *         description: nextCursor из предыдущего ответа
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200:
 *         description: Статьи получены
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/ArticleList' }
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       429:
 *         $ref: '#/components/responses/TooManyRequests'
 */
router.get('/', validate({ query: filterSchema }), ctrl.getAll)

/**
 * @openapi
 * /v1/articles/{id}:
 *   get:
 *     summary: Получить Статью
 *     tags: [Articles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200:
 *         description: Статья получена
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Article' }
 *       429:
 *         $ref: '#/components/responses/TooManyRequests'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 */
router.get('/:id', validate({ params: idParamsSchema }), ctrl.getOne)

/**
 * @openapi
 * /v1/articles:
 *   post:
 *     summary: Создать статью
 *     tags: [Articles]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/CreateArticle' }
 *           example: { title: "новая статья", content: 'Это пример текста статьи для документации. Сервер принимает статьи длиной не меньше двухсот символов, поэтому пример тоже должен быть достаточно длинным. Здесь может быть любой текст: главное, чтобы запрос из Swagger сработал с первого раза.', authorId: 1, status: "draft" }
 *     responses:
 *       201:
 *         description: Статья создана
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Article' }
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       422:
 *         $ref: '#/components/responses/Unprocessable'
 *       429:
 *         $ref: '#/components/responses/TooManyRequests'
 */
router.post('/', validate({ body: createArticleSchema }), ctrl.create)

/**
 * @openapi
 * /v1/articles/{id}:
 *   patch:
 *     summary: Обновить статью
 *     tags: [Articles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, minimum: 1 }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/UpdateArticle' }
 *           example: { title: "Новый заголовок" }
 *     responses:
 *       200:
 *         description: Статья обновлена
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Article' }
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       429:
 *         $ref: '#/components/responses/TooManyRequests'
 */
router.patch('/:id', validate({ body: updateArticleSchema, params: idParamsSchema }), ctrl.update)

/**
 * @openapi
 * /v1/articles/{id}:
 *   delete:
 *     summary: Удалить Статью
 *     tags: [Articles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       204:
 *         description: Статья удалена
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       429:
 *         $ref: '#/components/responses/TooManyRequests'
 */
router.delete('/:id', validate({ params: idParamsSchema }), ctrl.remove)