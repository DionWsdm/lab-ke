import { z } from "zod";

export const createStaffSchema = z.object({
    name: z.string().min(1, "name is required!").max(200, "name is too long (max 200 chars)!"),
    role: z.string().min(1, "role is required!"),
    linkedin: z.string().min(1, "linkedin username is required!"),
    division: z.enum(["DOSEN", "TECHNICAL", "NONTECHNICAL"]),
});

export const updateStaffSchema = z.object({
    name: z.string().max(200, "name is too long (max 200 chars)!").optional(),
    role: z.string().optional(),
    linkedin: z.string().optional(),
    division: z.enum(["DOSEN", "TECHNICAL", "NONTECHNICAL"]).optional(),
})

export type CreateStaffInput = z.infer<typeof createStaffSchema>;
export type UpdateStaffInput = z.infer<typeof updateStaffSchema>;