export function toWibDateTimeLocal(value: string | Date | null | undefined): string {
  if (!value) return "";
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return "";
  return new Date(date.getTime() + 7 * 60 * 60 * 1000).toISOString().slice(0, 16);
}

export function fromWibDateTimeLocal(value: string): Date {
  return new Date(`${value}:00+07:00`);
}

export function formatWibDate(value: string | Date): string {
  return new Date(value).toLocaleString("id-ID", {
    timeZone: "Asia/Jakarta", day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit", hour12: false,
  }) + " WIB";
}

export function validateDateRange(start: string | Date, end: string | Date): string | null {
  const a = new Date(start).getTime();
  const b = new Date(end).getTime();
  return !Number.isFinite(a) || !Number.isFinite(b) || b <= a ? "Tanggal akhir harus setelah tanggal mulai." : null;
}
