import { z } from "zod";

export const createStaffSchema = z.object({
    name: z.string().min(1, "name is required!").max(200, "name is too long (max 200 chars)!"),
    role: z.string().min(1, "role is required!"),
    linkedin: z.string().min(1, "linkedin username is required!"),
    divisionNumber: z.number().min(1, "enter a valid division number"),
});

export const updateStaffSchema = z.object({
    name: z.string().max(200, "name is too long (max 200 chars)!").optional(),
    role: z.string().optional(),
    linkedin: z.string().optional(),
    divisionNumber: z.number().min(1, "enter a valid division number").optional(),
})

export type CreateStaffInput = z.infer<typeof createStaffSchema>;
export type UpdateStaffInput = z.infer<typeof updateStaffSchema>;