import { test } from "node:test";
import assert from "node:assert/strict";
import { registrationErrorMessage } from "./registration-errors";
import { createRegistrationSchema } from "./schemas/registration.schema";

test("Field details replace the generic API message and retain every validation explanation", () => {
  assert.equal(registrationErrorMessage({ error: "Data registrasi tidak valid", details: { phoneNumber: ["Nomor terlalu pendek"], paymentProof: ["Maksimal 2 MB", "Format tidak didukung"] } }), "Nomor WhatsApp: Nomor terlalu pendek\nBukti pembayaran: Maksimal 2 MB\nBukti pembayaran: Format tidak didukung");
});
test("Business errors remain visible, and unexpected payloads have a useful fallback", () => {
  assert.equal(registrationErrorMessage({ error: "Email sudah terdaftar" }), "Email sudah terdaftar");
  assert.equal(registrationErrorMessage({ message: "Registrasi sudah ditutup" }), "Registrasi sudah ditutup");
  assert.equal(registrationErrorMessage(null, "Coba lagi"), "Coba lagi");
  assert.equal(registrationErrorMessage({ details: { email: undefined } }, "Coba lagi"), "Coba lagi");
});
test("Actual registration errors identify bad input, missing files and an unselected program", () => {
  const result = createRegistrationSchema.safeParse({ trainingId: "9a711ba1-9260-4c6c-9b70-63e8287bca6c", email: "not-an-email", phoneNumber: "+12", fullName: "  ", university: "ITS", faculty: "Engineering", major: "Electrical", ktm: null, paymentProof: null, programNumber: 0 });
  assert.equal(result.success, false);
  if (result.success) return;
  const message = registrationErrorMessage({ error: "Data registrasi tidak valid", details: result.error.flatten().fieldErrors });
  for (const expected of ["Email:", "Nomor WhatsApp:", "Nama lengkap: Nama lengkap wajib diisi", "KTM / kartu identitas: KTM / kartu identitas wajib diunggah", "Bukti pembayaran: Bukti pembayaran wajib diunggah", "Pilihan program/paket: Pilih salah satu program/paket"]) assert.ok(message.includes(expected), message);
  assert.ok(!message.includes("Data registrasi tidak valid"));
});
test("Unsupported and oversized files have distinct messages with the affected field", () => {
  const base = { trainingId: "9a711ba1-9260-4c6c-9b70-63e8287bca6c", email: "test@example.com", phoneNumber: "+6281234567890", fullName: "Siti", university: "ITS", faculty: "Engineering", major: "Electrical", programNumber: 1 };
  const result = createRegistrationSchema.safeParse({ ...base, ktm: new File(["bad"], "ktm.txt", { type: "text/plain" }), paymentProof: new File([new Uint8Array(2 * 1024 * 1024 + 1)], "proof.pdf", { type: "application/pdf" }) });
  assert.equal(result.success, false);
  if (result.success) return;
  const message = registrationErrorMessage({ details: result.error.flatten().fieldErrors });
  assert.ok(message.includes("Kartu identitas harus berupa JPG, PNG, WebP, atau PDF"));
  assert.ok(message.includes("Ukuran bukti pembayaran maksimal 2 MB"));
});
