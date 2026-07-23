import { z } from "zod"

export const createDivisionSchema = z.object({
    number: z.number().min(1, "Number minimum is 1"),
    title: z.string().min(1, "title is required!").max(100, "title is too long (max 100 chars)" ),
});

export const updateDivisionSchema = z.object({
    number: z.number().optional(),
    title: z.string().max(100, "title is too long (max 100 chars)" ).optional(),
})

export type CreateDivisionInput = z.infer<typeof createDivisionSchema>;
export type updateDivisionInput = z.infer<typeof updateDivisionSchema>;