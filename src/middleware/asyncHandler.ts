import {
       NextFunction,
       Request,
       RequestHandler,
       Response,

    } from 'express';

export const asyncHandler = <P = Record<string, string>, ResBody = unknown, ReqBody = unknown>(
    fn: (req: Request<P, ResBody, ReqBody>, res: Response<ResBody>, next: NextFunction) => Promise<unknown>,
  ): RequestHandler<P, ResBody, ReqBody> =>
  (req, res, next) => {
    fn(req, res, next).catch(next);
  };