export const registrationExportSelect = {
  fullName: true, createdAt: true, email: true, phoneNumber: true, university: true, faculty: true,
  ktmUrl: true, paymentProofUrl: true, price: true, isVerified: true, program: { select: { title: true } },
} as const;

export type RegistrationCsvRow = {
  fullName: string;
  createdAt: Date;
  email: string;
  phoneNumber: string;
  university: string;
  faculty: string | null;
  ktmUrl: string;
  paymentProofUrl: string;
  program: { title: string };
  price: number;
  isVerified: "PENDING" | "VERIFIED" | "REJECTED";
};

// Quote all fields and neutralize spreadsheet formulas in user-controlled text.
function cell(value: string | number, forceText = false) {
  const text = String(value);
  const safe = forceText || /^[\s\uFEFF]*[=+\-@]/u.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}

function registrationDate(date: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
  }).formatToParts(date);
  const get = (key: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === key)!.value;
  return `${get("year")}-${get("month")}-${get("day")} ${get("hour")}:${get("minute")}:${get("second")} +07:00`;
}

export function registrationsToCsv(rows: RegistrationCsvRow[]) {
  const headers = ["Nama", "Tanggal Pendaftaran (WIB)", "Email", "Nomor WhatsApp", "Universitas/Institusi", "Fakultas", "Link KTM", "Link Bukti Pembayaran", "Pilihan Program/Paket", "Jumlah Membayar (IDR)", "Status Verifikasi"];
  const records = rows.map((row) => [
    cell(row.fullName), cell(registrationDate(row.createdAt)), cell(row.email), cell(row.phoneNumber, true),
    cell(row.university), cell(row.faculty ?? ""), cell(row.ktmUrl), cell(row.paymentProofUrl),
    cell(row.program.title), cell(row.price), cell(row.isVerified),
  ].join(","));
  // UTF-8 BOM for Excel; CRLF and escaped quotes for standard CSV readers.
  return `\uFEFF${[headers.map((header) => cell(header)).join(","), ...records].join("\r\n")}\r\n`;
}
