import { z } from "zod"

export const createFunFactSchema = z.object({
    title: z.string().min(1, "title is required!"),
    desc: z.string().min(1, "description is required!").max(500, "description is too long (max 500 chars)"),
    postUrl: z.string().min(1, "postUrl is required!"),
});

export const updateFunFactSchema = z.object({
    title: z.string().optional(),
    desc: z.string().max(500, "description is too long (max 500 chars)").optional(),
    postUrl: z.string().optional(),
})

export type CreateFunFactInput = z.infer<typeof createFunFactSchema>;
export type updateFunFactInput = z.infer<typeof updateFunFactSchema>;