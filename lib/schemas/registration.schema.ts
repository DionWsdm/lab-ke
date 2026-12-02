import { z } from "zod";
import { registrationEmailSchema } from "@/lib/registration-email";
import { phoneNumberSchema } from "./phone-number.schema";

const MAX_FILE_SIZE = 2 * 1024 * 1024;
const mimes = ["image/jpeg", "image/png", "image/webp", "application/pdf",]

export const listRegistrationSchema = z.object({
  trainingId: z.string().uuid("Invalid training ID format").optional(),
});

export const registrationDetailsSchema = z.object({
  trainingId: z.string().uuid("Invalid training ID format"),
  email: registrationEmailSchema,
  phoneNumber: phoneNumberSchema,
  fullName: z.string().trim().min(1, "Nama lengkap wajib diisi").max(255, "Nama lengkap maksimal 255 karakter"),
  university: z.string().trim().min(1, "Universitas/institusi wajib diisi").max(255, "Universitas/institusi maksimal 255 karakter"),
  faculty: z.string().trim().min(1, "Isi fakultas atau tanda − jika tidak memiliki fakultas").max(255, "Fakultas maksimal 255 karakter"),
  major: z.string().trim().min(1, "Isi jurusan atau tanda − jika tidak memiliki jurusan").max(255, "Jurusan maksimal 255 karakter"),
  ktm: z.file({ error: "KTM / kartu identitas wajib diunggah" }).min(1, "Berkas kartu identitas kosong").max(MAX_FILE_SIZE, "Ukuran kartu identitas maksimal 2 MB").mime(mimes, "Kartu identitas harus berupa JPG, PNG, WebP, atau PDF"),
});

export const createRegistrationSchema = registrationDetailsSchema.extend({
  paymentProof: z.file({ error: "Bukti pembayaran wajib diunggah" }).min(1, "Berkas bukti pembayaran kosong").max(MAX_FILE_SIZE, "Ukuran bukti pembayaran maksimal 2 MB").mime(mimes, "Bukti pembayaran harus berupa JPG, PNG, WebP, atau PDF"),
  programNumber: z.coerce.number({ error: "Pilih salah satu program/paket" }).int("Pilihan program/paket tidak valid").positive("Pilih salah satu program/paket"),
});

export const updateRegistrationSchema = z.object({
  status: z.enum(["VERIFIED", "REJECTED"], "Status must be either VERIFIED or REJECTED.")
});

export type ListRegistrationQuery = z.infer<typeof listRegistrationSchema>;
export type CreateRegistrationInput = z.infer<typeof createRegistrationSchema>;
export type UpdateRegistrationInput = z.infer<typeof updateRegistrationSchema>;
