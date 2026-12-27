import { Router } from "express";
import ctrl from '../controllers/users.controller'
import { createUserSchema, updateUserSchema } from "../schemas/user.schema";
import { uploadImage } from "../middleware/upload";
import { idParamsSchema } from "../schemas/common.schema";
import { validate } from "../middleware/validate";

export const router = Router()

/**
 * @openapi
 * /v1/users:
 *   get:
 *     summary: Получить всех пользователей
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Пользователи получены
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/UserList' }
 *       429:
 *         $ref: '#/components/responses/TooManyRequests'
 */
router.get('/', ctrl.getAll)

/**
 * @openapi
 * /v1/users/{id}:
 *   get:
 *     summary: Получить пользователя
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200:
 *         description: Пользователь получен
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/User' }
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
 * /v1/users:
 *   post:
 *     summary: Создать пользователя
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/CreateUser' }
 *           example: { name: "Иван", email: ivan@gmail.com, nickname: iva }
 *     responses:
 *       201:
 *         description: Пользователь создан
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/User' }
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       409:
 *         $ref: '#/components/responses/Conflict'
 *       429:
 *         $ref: '#/components/responses/TooManyRequests'
 */
router.post('/', validate({ body: createUserSchema }), ctrl.create)

/**
 * @openapi
 * /v1/users/{id}:
 *   patch:
 *     summary: Обновить пользователя
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, minimum: 1 }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/UpdateUser' }
 *           example: { name: "Семен" }
 *     responses:
 *       200:
 *         description: Пользователь обновлен
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/User' }
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       409:
 *         $ref: '#/components/responses/Conflict'
 *       429:
 *         $ref: '#/components/responses/TooManyRequests'
 */
router.patch('/:id', validate({ body: updateUserSchema, params: idParamsSchema }), ctrl.update)

/**
 * @openapi
 * /v1/users/{id}:
 *   delete:
 *     summary: Удалить пользователя
 *     description: Статьи пользователя остаются, но без автора (authorId = null)
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       204:
 *         description: Пользователь удален
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       429:
 *         $ref: '#/components/responses/TooManyRequests'
 */
router.delete('/:id', validate({ params: idParamsSchema }), ctrl.remove)

/**
 * @openapi
 * /v1/users/{id}/avatar:
 *   post:
 *     summary: Загрузить аватар
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, minimum: 1 }
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               avatar:
 *                 type: string
 *                 format: binary
 *             required: ['avatar']
 *     responses:
 *       200:
 *         description: Аватар добавлен
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/User' }
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       413:
 *         $ref: '#/components/responses/TooLargeFile'
 *       429:
 *         $ref: '#/components/responses/TooManyRequests'
 */
router.post('/:id/avatar', validate({ params: idParamsSchema }), uploadImage, ctrl.uploadAvatar)