import { z } from "zod";
export const registrationEmailSchema = z.string().trim().toLowerCase().email("Email tidak valid");
export const DUPLICATE_REGISTRATION_MESSAGE = "Email ini sudah terdaftar pada training ini. Satu email hanya dapat mendaftar satu kali untuk training yang sama, termasuk jika memilih paket/program berbeda. Gunakan email lain untuk pendaftaran tambahan.";
