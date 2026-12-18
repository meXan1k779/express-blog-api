import { Request, Response } from "express";

import { Router } from 'express'

export const router = Router();

/**
 * @openapi
 * /health:
 *   get:
 *     summary: health check
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Статус ок
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/HealthData' }
 */
router.get('/', (req: Request, res: Response) => {
    const response = {
        status: 'ok',
        upTimeProcess: process.uptime(),
        time: new Date().toLocaleString(),
    }

    res.json(response)
});