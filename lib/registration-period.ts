export function isRegistrationOpen(start: Date, end: Date, now = new Date()): boolean {
  return now.getTime() >= start.getTime() && now.getTime() < end.getTime();
}
export const REGISTRATION_CLOSED_MESSAGE = "Registrasi training belum dibuka atau sudah ditutup. Pendaftaran hanya diterima selama periode registrasi.";

export type RegistrationPeriod = { regisStartDate: string | Date; regisEndDate: string | Date };

export function getTrainingRegistrationPeriod(programs: readonly RegistrationPeriod[]) {
  if (!programs.length) return { regisStartDate: null, regisEndDate: null };
  return {
    regisStartDate: new Date(Math.min(...programs.map(p => new Date(p.regisStartDate).getTime()))),
    regisEndDate: new Date(Math.max(...programs.map(p => new Date(p.regisEndDate).getTime()))),
  };
}

export function hasOpenProgram(programs: readonly RegistrationPeriod[], now = new Date()) {
  return programs.some(p => isRegistrationOpen(new Date(p.regisStartDate), new Date(p.regisEndDate), now));
}
