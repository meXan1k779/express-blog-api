import { Router } from "express";
import { validateBody } from "../middleware/validateBody";
import ctrl from '../controllers/users.controller'
import { createUserSchema, updateUserSchema } from "../schemas/user.schema";
import { uploadImage } from "../middleware/upload";

export const router = Router()

router.get('/', ctrl.getAll)
router.get('/:id', ctrl.getOne)
router.post('/', validateBody(createUserSchema), ctrl.create)
router.patch('/:id', validateBody(updateUserSchema), ctrl.update)
router.delete('/:id', ctrl.remove)
router.post('/:id/avatar', uploadImage, ctrl.uploadAvatar)