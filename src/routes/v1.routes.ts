import { Router } from "express";
import {router as userRouter} from './user.routes'

export const router = Router()

router.use('/users', userRouter)