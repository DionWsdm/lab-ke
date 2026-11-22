import { z } from "zod";
import { validateDateRange } from "@/lib/wib-date";

export const createModuleSchema = z.object({
  title: z.string().min(1, "Title is required"),
  price: z.number().int().positive("Price must be a positive integer"),
  startDate: z.string().datetime("Invalid startDate format"),
  endDate: z.string().datetime("Invalid endDate format"),
  groupUrl: z.string().url("Invalid group URL"),
}).superRefine((data, ctx) => {
  if (data.startDate && data.endDate && validateDateRange(data.startDate, data.endDate)) ctx.addIssue({ code: "custom", path: ["endDate"], message: "Tanggal akhir harus setelah tanggal mulai." });
});

export const updateModuleSchema = z.object({
  title: z.string().min(1, "Title is required").optional(),
  price: z.number().int().positive("Price must be a positive integer").optional(),
  startDate: z.string().datetime("Invalid startDate format").optional(),
  endDate: z.string().datetime("Invalid endDate format").optional(),
  groupUrl: z.string().url("Invalid group URL").optional(),
}).superRefine((data, ctx) => {
  if (data.startDate && data.endDate && validateDateRange(data.startDate, data.endDate)) ctx.addIssue({ code: "custom", path: ["endDate"], message: "Tanggal akhir harus setelah tanggal mulai." });
});

export type CreateModuleInput = z.infer<typeof createModuleSchema>;
export type UpdateModuleInput = z.infer<typeof updateModuleSchema>;