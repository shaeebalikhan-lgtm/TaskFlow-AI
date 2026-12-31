import { z } from "zod";

export const registerSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, "Name must contain at least 2 characters")
        .max(50),
    email: z
        .string()
        .trim()
        .email("Please enter a valid email")
        .max(254)
        .transform((value) => value.toLowerCase()),
    password: z
        .string()
        .min(8, "Password must contain at least 8 characters")
        .max(72, "Password is too long"),
});

export const loginSchema = z.object({
    email: z
        .string()
        .trim()
        .email("Please enter a valid email")
        .max(254)
        .transform((value) => value.toLowerCase()),
    password: z
        .string()
        .min(1, "Password is required")
        .max(72),
});

export const UpdatePassword = z.object({
    currentPassword: z.string().min(1, "Current Password is required").max(72),
    newPassword: z.string().min(1, "New Password is required").max(72),
})