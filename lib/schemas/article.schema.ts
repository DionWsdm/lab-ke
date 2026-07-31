import { z } from "zod"

const MAX_FILE_SIZE = 2 * 1024 * 1024;
const mimes = ["image/jpeg", "image/png", "image/webp"];

export const createArticleSchema = z.object({
    title: z.string().min(1, "title is required!"),
    topic: z.string().min(1, "topic is required!").max(50, "topic is too long (max 50 chars)"),
    image: z.file().max(MAX_FILE_SIZE, "Maximum file size is 2 MB").mime(mimes),
    content: z.string().min(1, "content is required!"),
});

export const updateArticleSchema = z.object({
    title: z.string().min(1, "title is required!").optional(),
    topic: z.string().min(1, "topic is required!").max(50, "topic is too long (max 50 chars)").optional(),
    image: z.file().max(MAX_FILE_SIZE, "Maximum file size is 2 MB").mime(mimes).optional(),
    content: z.string().min(1, "content is required!").optional(),
})

export type CreateArticleInput = z.infer<typeof createArticleSchema>;
export type UpdateArticleInput = z.infer<typeof updateArticleSchema>;