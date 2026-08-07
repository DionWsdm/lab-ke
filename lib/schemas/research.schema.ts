import { z } from "zod"

export const createResearchSchema = z.object({
    title: z.string().min(1, "title is required!"),
    date: z.string().datetime("Invalid date format, use ISO 8601"),
    journal: z.string().min(1, "title is required!"),
    doi: z.string().min(1, "title is required!"),
});

export const updateResearchSchema = z.object({
    title: z.string().min(1, "title is required!").optional(),
    date: z.string().datetime("Invalid date format, use ISO 8601").optional(),
    journal: z.string().min(1, "title is required!").optional(),
    doi: z.string().min(1, "title is required!").optional(),
});

export type CreateResearchInput = z.infer<typeof createResearchSchema>;
export type UpdateResearchInput = z.infer<typeof updateResearchSchema>;