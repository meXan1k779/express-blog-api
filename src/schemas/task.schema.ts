import { z } from 'zod'

export type CreateTaskDto = z.infer<typeof createTaskSchema>
export type UpdateTaskDto = z.infer<typeof updateTaskSchema>
export type ListTaskDto = z.infer<typeof listQuerySchema>
export type Task = z.infer<typeof taskSchema>

export const createTaskSchema = z.object({
    title: z.string().trim().min(1).max(200),
    done: z.boolean().default(false),
    tags: z.array(z.string().trim().min(1).max(20)).max(10, 'больше 10 тегов нельзя').default([]),
})

export const updateTaskSchema = z.object({
    title: z.string().trim().min(1).max(200).optional(),
    done: z.boolean().optional(),
    tags: z.array(z.string().trim().min(1).max(20)).max(10, 'больше 10 тегов нельзя').optional()
}).refine((data) => !!Object.values(data).length, { message: 'Нужно передать хотя бы одно поле: title, done или tags' })

export const idParamsSchema = z.object({
    id: z.coerce.number().int().positive()
})

export const listQuerySchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    search: z.string().trim().optional(),
})

export const taskSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().trim().min(1).max(200),
  done: z.boolean(),
  tags: z.array(z.string().trim().min(1).max(20)).max(10, 'больше 10 тегов нельзя'),
  image: z.string().optional(),
})

export const imageSchema = z.object({
    fileUrl: z.string()
})