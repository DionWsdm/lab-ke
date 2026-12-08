import { createHash } from "node:crypto";
import type { RegistrationCsvRow } from "./registration-csv";

export const registrationExportSelect = {
  fullName: true, createdAt: true, email: true, phoneNumber: true, university: true, faculty: true,
  ktmUrl: true, paymentProofUrl: true, price: true, isVerified: true, program: { select: { title: true } },
} as const;

export function registrationBackupSnapshot(trainingId: string, programNumber: number | undefined, rows: RegistrationCsvRow[]) {
  return createHash("sha256").update(JSON.stringify([trainingId, programNumber ?? null, rows])).digest("hex");
}

export class RegistrationBackupError extends Error {}

export function assertRegistrationBackup(snapshot: string | null, trainingId: string, programNumber: number | undefined, rows: RegistrationCsvRow[]) {
  if (!snapshot || snapshot !== registrationBackupSnapshot(trainingId, programNumber, rows)) {
    throw new RegistrationBackupError("Data peserta berubah atau backup CSV belum tersedia. Silakan ulangi penghapusan untuk mengunduh data terbaru.");
  }
}
