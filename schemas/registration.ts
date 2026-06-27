import { z } from "zod";

export const registrationSchema = z.object({
    fullName: z
        .string()
        .trim()
        .min(3, "Full name must contain at least 3 characters.")
        .max(100),

    email: z
        .email("Invalid email address."),

    university: z
        .string()
        .trim()
        .min(3),

    department: z
        .string()
        .trim()
        .min(3),

    program: z
        .string()
        .trim()
        .min(2),
});

export type RegistrationForm = z.infer<typeof registrationSchema>;