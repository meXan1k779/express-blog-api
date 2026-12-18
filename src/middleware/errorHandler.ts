import { ErrorRequestHandler, NextFunction, Request, Response } from "express";
import multer from "multer";
import { ZodError } from "zod";

interface HttpError extends Error {
  statusCode?: number;
  isOperational?: boolean;
  fields?: string[];
  type?: string;
}

export function errorHandler(err: HttpError, req: Request, res: Response, next: NextFunction) {
  if (res.headersSent) return next(err);

    if (err instanceof ZodError) {
    const details = err.issues.map((issue) => ({
      path: issue.path.join('.'),
      message: issue.message,
    }));

    res.status(400).json({
      error: "Validation failed",
      code: 400,
      details,
    })
    return
  }

  if(err instanceof multer.MulterError){
      const status = err.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
      return res.status(status).json({ error: err.message, code: status });
  }

  const status = err.statusCode || 500;
  const isMalformedJson = err.type === 'entity.parse.failed';
  const isOperational = err.isOperational || isMalformedJson;

  if (!isOperational) console.error(err);

  res.status(status).json({
    error: isMalformedJson ? 'Invalid JSON' : isOperational ? err.message : 'Internal Server Error',
    code: status,
    ...(err.fields && { fields: err.fields }),
  });
}
