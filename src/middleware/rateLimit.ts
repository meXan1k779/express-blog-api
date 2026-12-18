import { NextFunction, Request, Response } from "express";

type RateLimitProps = {
  limit: number;
  windowMs: number;
}

export function rateLimit({limit, windowMs}: RateLimitProps){
  const limitMap = new Map<string, { count: number; firstTime: number }>()

  setInterval(() => {
    for(const [key, value] of limitMap){
      if(Date.now() - value.firstTime > windowMs){
        limitMap.delete(key)
      }
    }
  }, windowMs + 50000).unref()

  return (req: Request, res: Response, next: NextFunction) => {
    const key = req.ip ?? 'unknown';
    const entryReq = limitMap.get(key)
    res.set('X-RateLimit-Limit', `${limit}`)

    if(!entryReq || Date.now() - entryReq.firstTime > windowMs){
      limitMap.set(key, {count: 1, firstTime: Date.now()})
      res.set('X-RateLimit-Remaining', `${limit - 1}`)
      return next()
    }
    if(entryReq.count >= limit){
      const retryTime = Math.ceil((windowMs - Date.now() + entryReq.firstTime)/1000)

      res.set('X-RateLimit-Remaining', `${0}`)
      res.set('Retry-After', `${retryTime}`)
      return res.status(429).json({error: 'превышен лимит', code: 429})
    }
      res.set('X-RateLimit-Remaining', `${limit - entryReq.count - 1}`)
      entryReq.count++
      next()
  }
}