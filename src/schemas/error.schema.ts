import { z } from "zod";

export const errorSchema = z.object({
    error: z.string(),
    code: z.number(),
    details: z.array(z.object({
        path: z.string(),
        message: z.string(),
    })).optional(),
    fields: z.array(z.string()).optional()
})