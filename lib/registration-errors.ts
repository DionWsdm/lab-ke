export const registrationFieldLabels: Record<string, string> = {
  trainingId: "Training", fullName: "Nama lengkap", email: "Email", phoneNumber: "Nomor WhatsApp",
  university: "Universitas/institusi", faculty: "Fakultas", major: "Jurusan", ktm: "KTM / kartu identitas",
  paymentProof: "Bukti pembayaran", programNumber: "Pilihan program/paket",
};

export function registrationErrorMessage(payload: unknown, fallback = "Registrasi gagal. Silakan coba lagi."): string {
  if (!payload || typeof payload !== "object") return fallback;
  const data = payload as Record<string, unknown>;
  const details = data.details ?? data.errors;
  const messages: string[] = [];
  if (details && typeof details === "object" && !Array.isArray(details)) {
    for (const [field, errors] of Object.entries(details)) {
      const entries = Array.isArray(errors) ? errors : [errors];
      for (const error of entries) if (typeof error === "string" && error.trim()) messages.push(`${registrationFieldLabels[field] ?? field}: ${error}`);
    }
  }
  if (messages.length) return [...new Set(messages)].join("\n");
  return typeof data.error === "string" && data.error.trim() ? data.error : typeof data.message === "string" && data.message.trim() ? data.message : fallback;
}
