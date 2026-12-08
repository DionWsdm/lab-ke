import { z } from "zod";
import { validateDateRange } from "@/lib/wib-date";

export const createModuleSchema = z.object({
  title: z.string().min(1, "Title is required"),
  price: z.number().int().positive("Price must be a positive integer"),
  regisStartDate: z.string().datetime("Invalid registration start date"),
  regisEndDate: z.string().datetime("Invalid registration end date"),
  startDate: z.string().datetime("Invalid startDate format"),
  endDate: z.string().datetime("Invalid endDate format"),
  groupUrl: z.string().url("Invalid group URL"),
}).superRefine((data, ctx) => {
  if (data.regisStartDate && data.regisEndDate && validateDateRange(data.regisStartDate, data.regisEndDate)) ctx.addIssue({ code: "custom", path: ["regisEndDate"], message: "Tanggal akhir registrasi harus setelah tanggal mulai registrasi." });
  if (data.startDate && data.endDate && validateDateRange(data.startDate, data.endDate)) ctx.addIssue({ code: "custom", path: ["endDate"], message: "Tanggal akhir event harus setelah tanggal mulai event." });
});

export const updateModuleSchema = z.object({
  title: z.string().min(1, "Title is required").optional(),
  price: z.number().int().positive("Price must be a positive integer").optional(),
  regisStartDate: z.string().datetime("Invalid registration start date").optional(),
  regisEndDate: z.string().datetime("Invalid registration end date").optional(),
  startDate: z.string().datetime("Invalid startDate format").optional(),
  endDate: z.string().datetime("Invalid endDate format").optional(),
  groupUrl: z.string().url("Invalid group URL").optional(),
}).superRefine((data, ctx) => {
  if (data.regisStartDate && data.regisEndDate && validateDateRange(data.regisStartDate, data.regisEndDate)) ctx.addIssue({ code: "custom", path: ["regisEndDate"], message: "Tanggal akhir registrasi harus setelah tanggal mulai registrasi." });
  if (data.startDate && data.endDate && validateDateRange(data.startDate, data.endDate)) ctx.addIssue({ code: "custom", path: ["endDate"], message: "Tanggal akhir event harus setelah tanggal mulai event." });
});

export type CreateModuleInput = z.infer<typeof createModuleSchema>;
export type UpdateModuleInput = z.infer<typeof updateModuleSchema>;