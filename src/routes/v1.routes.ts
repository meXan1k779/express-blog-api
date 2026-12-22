import { Router } from "express";
import {router as userRouter} from './user.routes'
import {router as articleRouter} from './article.routes'

export const router = Router()

router.use('/users', userRouter)
router.use('/articles', articleRouter)