import { z } from "zod";

export const createModuleSchema = z.object({
  title: z.string().min(1, "Title is required"),
  price: z.number().int().positive("Price must be a positive integer"),
  startDate: z.string().datetime("Invalid startDate format"),
  endDate: z.string().datetime("Invalid endDate format"),
  groupUrl: z.string().url("Invalid group URL"),
});

export type CreateModuleInput = z.infer<typeof createModuleSchema>;