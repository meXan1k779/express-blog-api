import { NextFunction, Request, Response } from 'express';
import z from 'zod';

export function validate({ params, body, query }: { params?: z.ZodType, body?: z.ZodType, query?: z.ZodType }) {
    return (req: Request, res: Response, next: NextFunction) => {
        if (body) {
            req.body = body.parse(req.body)
        }
        if (params) {
            res.locals.params = params.parse(req.params)
        }
        if(query){
            res.locals.query = query.parse(req.query)
        }

        next();
    };
}