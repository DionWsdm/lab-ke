import { z } from "zod"

export const createAchievementSchema = z.object({
    title: z.string().min(1, "title is required!"),
    secondTitle: z.string().optional(),
    awards: z.string().optional(),
    desc: z.string().max(300, "description is too long (max 300 chars)").optional(),
    year: z.number().min(1000, "Enter a valid year!").max(3000, "Enter a valid year!"),
    location: z.string().min(1, "location is required"),
    firstAward: z.string().max(100, "award is too long (max 100 chars)").optional(),
    secondAward: z.string().max(100, "award is too long (max 100 chars)").optional(),
    thirdAward: z.string().max(100, "award is too long (max 100 chars)").optional(),
    fourthAward: z.string().max(100, "award is too long (max 100 chars)").optional(),
});

export const updateAchievementSchema = z.object({
    title: z.string().min(1, "title is required!").optional(),
    secondTitle: z.string().optional(),
    awards: z.string().optional(),
    desc: z.string().max(300, "description is too long (max 300 chars)").optional(),
    year: z.number().min(1000, "Enter a valid year!").max(3000, "Enter a valid year!").optional(),
    location: z.string().min(1, "location is required").optional(),
    firstAward: z.string().max(100, "award is too long (max 100 chars)").optional(),
    secondAward: z.string().max(100, "award is too long (max 100 chars)").optional(),
    thirdAward: z.string().max(100, "award is too long (max 100 chars)").optional(),
    fourthAward: z.string().max(100, "award is too long (max 100 chars)").optional(),
})

export type CreateAchievementInput = z.infer<typeof createAchievementSchema>;
export type updateAchievementInput = z.infer<typeof updateAchievementSchema>;