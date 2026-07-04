import { z } from "zod";


const MAX_FILE_SIZE = 2 * 1024 * 1024;
const mimes = ["image/jpeg", "image/png", "image/webp", "application/pdf",]

export const createPictureSchema = z.object({
    image: z.file().max(MAX_FILE_SIZE, "Maximum file size is 2 MB").mime(mimes),
    title: z.string().min(1, "Title is required").max(255, "Title is too long (max 255 characters")
});

export type CreatePictureInput = z.infer<typeof createPictureSchema>