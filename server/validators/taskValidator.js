import { z } from 'zod';

export const taskSchema = z.object({
    title: z.string().trim().min(1, "Title is required").max(120),
    description: z.string().trim().max(2000).optional().default(""),
    priority: z.enum(["low", "medium", "high"]).optional().default("medium"),
    status: z.enum(["pending", "in-progress", "completed"]).optional().default("pending"),
    category: z.string().trim().max(50).default("General"),
    dueDate: z
        .union([z.string().datetime({ offset: true }), z.null()])
        .optional()
        .transform((value) => value ? new Date(value) : null),
})

export const updateTaskSchema = taskSchema.partial();

//.partial() takes all the rules from taskSchema and makes every field optional.




