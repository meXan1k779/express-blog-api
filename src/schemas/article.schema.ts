import { z } from 'zod'


export type Article = z.infer<typeof articleSchema>
export type CreateArticleDto = z.infer<typeof createArticleSchema>
export type UpdateArticleDto = z.infer<typeof updateArticleSchema>
export type FiltersArticleDto = z.infer<typeof filterSchema>

const ARTICLE_STATUSES = ['draft', 'published'] as const
export const statusSchema = z.enum(ARTICLE_STATUSES)

const articleBaseSchema = z.object({
    title: z.string().trim().min(2).max(150),
    content: z.string().trim().min(200).max(50000),
    authorId: z.number().int().positive(),
    status: statusSchema
})

export const createArticleSchema = articleBaseSchema.extend({
    status: statusSchema.default('draft'),
})

export const updateArticleSchema = articleBaseSchema
    .omit({ authorId: true })
    .partial()
    .refine((data) => !!Object.values(data).length, { message: 'Нужно передать хотя бы одно поле: title, content, status' })

export const articleSchema = z.object({
    title: z.string(),
    content: z.string(),
    authorId: z.number().nullable(),
    status: statusSchema,
    id: z.number().int().positive(),
    createdAt: z.string(),
    updatedAt: z.string(),
})

export const filterSchema = z.object({
    author: z.coerce.number().int().positive().optional(),
    status: statusSchema.optional(),
    search: z.string().trim().optional(),
    cursor: z.coerce.number().int().positive().optional(),
    limit: z.coerce.number().int().positive().max(100).default(10)
})

export const articleListSchema = z.object({
    data: articleSchema.array(),
    meta: z.object({
        hasNext: z.boolean(),
        nextCursor: z.number().int().positive().nullable(),
        limit:  z.number().int().positive(),
    }),
})