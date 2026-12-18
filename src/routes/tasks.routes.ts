import { Router } from "express";
import { validateBody } from "../middleware/validateBody";
import ctrl from '../controllers/tasks.controller'
import { createTaskSchema, updateTaskSchema } from "../schemas/task.schema";
import { uploadImage } from "../middleware/upload";


export const router = Router();

/**
 * @openapi
 * /tasks:
 *   get:
 *     summary: Получить все задачи
 *     tags: [Tasks]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, minimum: 1, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, minimum: 1, maximum: 100, default: 10 }
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Задачи получены
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/TaskList' }
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       429:
 *         $ref: '#/components/responses/TooManyRequests'
 */
router.get('/', ctrl.getAll);

/**
 * @openapi
 * /tasks/{id}:
 *   get:
 *     summary: Получить задачу
 *     tags: [Tasks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200:
 *         description: Задача получена
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Task' }
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       429:
 *         $ref: '#/components/responses/TooManyRequests'
 */
router.get('/:id', ctrl.getOne);

/**
 * @openapi
 * /tasks/{id}:
 *   delete:
 *     summary: Удалить задачу
 *     tags: [Tasks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       204:
 *         description: Задача удалена
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       429:
 *         $ref: '#/components/responses/TooManyRequests'
 */
router.delete('/:id', ctrl.removeOne)

/**
 * @openapi
 * /tasks/{id}:
 *   patch:
 *     summary: Обновить задачу
 *     tags: [Tasks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, minimum: 1 }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/UpdateTask' }
 *           example: { title: "Купить молоко 1", tags: ["дом", "еще дом"] }
 *     responses:
 *       200:
 *         description: Задача обновлена
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Task' }
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       429:
 *         $ref: '#/components/responses/TooManyRequests'
 */
router.patch('/:id', validateBody(updateTaskSchema),  ctrl.updateOne)

/**
 * @openapi
 * /tasks:
 *   post:
 *     summary: Создать задачу
 *     tags: [Tasks]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/CreateTask' }
 *           example: { title: "Купить молоко", tags: ["дом"] }
 *     responses:
 *       201:
 *         description: Задача создана
 *         headers:
 *           Location: { schema: { type: string }, description: URL новой задачи }
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Task' }
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       429:
 *         $ref: '#/components/responses/TooManyRequests'
 */
router.post('/', validateBody(createTaskSchema), ctrl.createOne)

/**
 * @openapi
 * /tasks/{id}/image:
 *   post:
 *     summary: Загрузить картинку
 *     tags: [Tasks]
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
 *               image:
 *                 type: string
 *                 format: binary
 *             required: ['image']
 *     responses:
 *       201:
 *         description: Картинка добавлена
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/ImageUpload' }
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       413:
 *         $ref: '#/components/responses/TooLargeFile'
 *       429:
 *         $ref: '#/components/responses/TooManyRequests'
 */
router.post('/:id/image', uploadImage, ctrl.uploadImage)