import { NextFunction, Request, Response } from 'express';
import z from 'zod';

export function validateBody(schema: z.ZodType) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const validatedBody = schema.parse(req.body)
    req.body = validatedBody

    next();
  };
}