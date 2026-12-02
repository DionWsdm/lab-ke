import { z } from "zod";

export const phoneNumberSchema = z.string().trim().regex(/^\+?[0-9]{10,15}$/, "Gunakan 10–15 digit angka, dengan tanda + opsional di awal (contoh: +6281234567890).");
