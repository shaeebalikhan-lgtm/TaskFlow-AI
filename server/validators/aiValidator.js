import { z } from "zod";

export const descriptionValidator = z.object({
    title: z.string().trim().min(3).max(200)
});

export const breakdownValidator = z.object({
    title: z.string().trim().min(3).max(200),
});

export const suggestionsValidator = z.object({
    goals: z.string().trim().min(5).max(1000),
});