import { z } from "zod";
import { registrationEmailSchema } from "@/lib/registration-email";

const MAX_FILE_SIZE = 2 * 1024 * 1024;
const mimes = ["image/jpeg", "image/png", "image/webp", "application/pdf",]

export const listRegistrationSchema = z.object({
  trainingId: z.string().uuid("Invalid training ID format").optional(),
});

export const createRegistrationSchema = z.object({
  trainingId: z.string().uuid("Invalid training ID format"),
  email: registrationEmailSchema,
  phoneNumber: z.string().min(10, "Invalid phone number format").max(13, "Invalid phone number format"),
  fullName: z.string().min(1, "Full name is required"),
  university: z.string().min(1, "University is required"),
  faculty: z.string().min(1, "Faculty is required"),
  major: z.string().min(1, "Major is required"),
  ktm: z.file().max(MAX_FILE_SIZE, "Maximum file size is 2 MB").mime(mimes),
  paymentProof: z.file().max(MAX_FILE_SIZE, "Maximum file size is 2 MB").mime(mimes),
  programNumber: z.coerce.number().int().positive()
});

export const updateRegistrationSchema = z.object({
  status: z.enum(["VERIFIED", "REJECTED"], "Status must be either VERIFIED or REJECTED.")
});

export type ListRegistrationQuery = z.infer<typeof listRegistrationSchema>;
export type CreateRegistrationInput = z.infer<typeof createRegistrationSchema>;
export type UpdateRegistrationInput = z.infer<typeof updateRegistrationSchema>;