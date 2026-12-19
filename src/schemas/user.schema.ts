import { z } from 'zod'

export type User = z.infer<typeof userSchema>
export type CreateUserDto = z.infer<typeof createUserSchema>
export type UpdateUserDto = z.infer<typeof updateUserSchema>

const phoneRegExp = /^\+[1-9]\d{6,14}$/

export const createUserSchema = z.object({
     name: z.string().trim().min(2).max(150).optional(),
     secondName: z.string().trim().min(3).max(150).optional(),
     email: z.string().trim().toLowerCase().pipe(z.email()),
     phoneNumber: z.string().regex(phoneRegExp, 'Телефон в формате +79991234567').optional(),
     nickname: z.string().trim().min(3).max(100),
})

export const updateUserSchema = createUserSchema.partial().refine((data) => !!Object.values(data).length, { message: 'Нужно передать хотя бы одно поле: name, secondName, email, phoneNumber или nickname' })

export const userSchema = z.object({
     name: z.string().optional(),
     secondName: z.string().optional(),
     email: z.email(),
     phoneNumber: z.string().regex(phoneRegExp, 'Телефон в формате +79991234567').optional(),
     nickname: z.string(),
     createdAt: z.string(),
     avatarUrl: z.string().nullable(),
     id: z.number().int().positive(),
})

export const idParamsSchema = z.object({
    id: z.coerce.number().int().positive()
})