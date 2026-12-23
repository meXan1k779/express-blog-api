import { Router } from "express";
import ctrl from '../controllers/users.controller'
import { createUserSchema, updateUserSchema } from "../schemas/user.schema";
import { uploadImage } from "../middleware/upload";
import { idParamsSchema } from "../schemas/common.schema";
import { validate } from "../middleware/validate";

export const router = Router()

router.get('/', ctrl.getAll)
router.get('/:id', validate({ params: idParamsSchema }), ctrl.getOne)
router.post('/', validate({ body: createUserSchema }), ctrl.create)
router.patch('/:id', validate({ body: updateUserSchema, params: idParamsSchema }), ctrl.update)
router.delete('/:id', validate({ params: idParamsSchema }), ctrl.remove)
router.post('/:id/avatar', validate({ params: idParamsSchema }), uploadImage, ctrl.uploadAvatar)