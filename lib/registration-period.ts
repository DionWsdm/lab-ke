export function isRegistrationOpen(start: Date, end: Date, now = new Date()): boolean {
  return now.getTime() >= start.getTime() && now.getTime() < end.getTime();
}
export const REGISTRATION_CLOSED_MESSAGE = "Registrasi training belum dibuka atau sudah ditutup. Pendaftaran hanya diterima selama periode registrasi.";
