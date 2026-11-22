import { z } from "zod";
import { validateDateRange } from "@/lib/wib-date";
import { trainingLinksSchema } from "./training-links.schema";

export const createTrainingSchema = z.object({
  title: z.string().min(1, "Title is required"),
  location: z.string().min(1, "Location is required"),
  regisStartDate: z.string().datetime("Invalid regisStartDate format, use ISO 8601"),
  regisEndDate: z.string().datetime("Invalid regisStartDate format, use ISO 8601"),
  description: z.string().optional(),
  benefits: z.string().optional(),
  links: trainingLinksSchema.optional(),
  contactPerson: z.string().trim().max(4000, "Contact Person maksimal 4000 karakter").optional(),
  registReceivedSubject: z.string().optional(),
  registReceivedBody: z.string().optional(),
  registVerifiedSubject: z.string().optional(),
  registVerifiedBody: z.string().optional(),
  registRejectedSubject: z.string().optional(),
  registRejectedBody: z.string().optional(),
}).superRefine((data, ctx) => {
  if (data.regisStartDate && data.regisEndDate && validateDateRange(data.regisStartDate, data.regisEndDate)) ctx.addIssue({ code: "custom", path: ["regisEndDate"], message: "Tanggal akhir harus setelah tanggal mulai." });
});

export const updateTrainingSchema = z.object({
  title: z.string().min(1, "Title is required").optional(),
  location: z.string().min(1, "Location is required").optional(),
  regisStartDate: z.string().datetime("Invalid regisStartDate format, use ISO 8601").optional(),
  regisEndDate: z.string().datetime("Invalid regisStartDate format, use ISO 8601").optional(),
  description: z.string().optional(),
  benefits: z.string().optional(),
  links: trainingLinksSchema.optional(),
  contactPerson: z.string().trim().max(4000, "Contact Person maksimal 4000 karakter").optional(),
  registReceivedSubject: z.string().optional(),
  registReceivedBody: z.string().optional(),
  registVerifiedSubject: z.string().optional(),
  registVerifiedBody: z.string().optional(),
  registRejectedSubject: z.string().optional(),
  registRejectedBody: z.string().optional(),
}).superRefine((data, ctx) => {
  if (data.regisStartDate && data.regisEndDate && validateDateRange(data.regisStartDate, data.regisEndDate)) ctx.addIssue({ code: "custom", path: ["regisEndDate"], message: "Tanggal akhir harus setelah tanggal mulai." });
});

export const trainingIdSchema = z.object({
  id: z.string().uuid("Invalid training ID format"),
});

export type CreateTrainingInput = z.infer<typeof createTrainingSchema>;
export type UpdateTrainingInput = z.infer<typeof updateTrainingSchema>;
