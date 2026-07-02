import { z } from "zod";

export const createModuleSchema = z.object({
  title: z.string().min(1, "Title is required"),
  price: z.number().int().positive("Price must be a positive integer"),
  startDate: z.string().datetime("Invalid startDate format"),
  endDate: z.string().datetime("Invalid endDate format"),
  groupUrl: z.string().url("Invalid group URL"),
});

export const updateModuleSchema = z.object({
  title: z.string().min(1, "Title is required").optional(),
  price: z.number().int().positive("Price must be a positive integer").optional(),
  startDate: z.string().datetime("Invalid startDate format").optional(),
  endDate: z.string().datetime("Invalid endDate format").optional(),
  groupUrl: z.string().url("Invalid group URL").optional(),
});

export type CreateModuleInput = z.infer<typeof createModuleSchema>;
export type UpdateModuleInput = z.infer<typeof updateModuleSchema>;