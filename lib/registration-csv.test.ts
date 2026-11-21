import { test } from "node:test";
import assert from "node:assert/strict";
import { registrationsToCsv, type RegistrationCsvRow } from "./registration-csv";

const registration: RegistrationCsvRow = {
  fullName: 'Siti "A", B', createdAt: new Date("2026-11-21T20:30:00Z"), email: "siti@example.com",
  phoneNumber: "081234567890", university: "Institut Teknologi\nSurabaya", faculty: null,
  ktmUrl: "https://example.com/ktm", paymentProofUrl: "https://example.com/payment", program: { title: "Paket A" }, price: 150000,
  isVerified: "PENDING",
};

test("Export preserves all eleven fields, WIB date, original price, Unicode and CSV escaping", () => {
  const csv = registrationsToCsv([registration]);
  assert.ok(csv.startsWith("\uFEFF"));
  assert.ok(csv.includes('"Siti ""A"", B","2026-11-22 03:30:00 +07:00","siti@example.com","\'081234567890"'));
  assert.ok(csv.includes('"Institut Teknologi\nSurabaya","","https://example.com/ktm","https://example.com/payment","Paket A","150000","PENDING"\r\n'));
});

test("An empty training exports a valid header-only CSV", () => {
  const csv = registrationsToCsv([]);
  assert.equal(csv.split("\r\n").length, 2);
  assert.equal(csv.slice(1).split("\r\n")[0].split(",").length, 11);
});

test("Export includes every verification status in its dedicated column", () => {
  const statuses = ["PENDING", "VERIFIED", "REJECTED"] as const;
  const csv = registrationsToCsv(statuses.map((isVerified) => ({ ...registration, isVerified })));
  assert.ok(csv.split("\r\n")[0].endsWith(',"Status Verifikasi"'));
  for (const status of statuses) assert.ok(csv.includes(`,"${status}"\r\n`));
});

test("Spreadsheet formulas are neutralized, including leading whitespace and WhatsApp +62", () => {
  const csv = registrationsToCsv([{ ...registration, fullName: '=HYPERLINK("bad")', university: "  @SUM(1)", faculty: "+1", phoneNumber: "+6281234567890" }]);
  assert.ok(csv.includes('"\'=HYPERLINK(""bad"")"'));
  assert.ok(csv.includes('"\'  @SUM(1)"'));
  assert.ok(csv.includes('"\'+1"'));
  assert.ok(csv.includes('"\'+6281234567890"'));
});
