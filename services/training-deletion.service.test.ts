import { test } from "node:test";
import assert from "node:assert/strict";
import { registrationBackupSnapshot, RegistrationBackupError } from "../lib/registration-backup";
import type { RegistrationCsvRow } from "../lib/registration-csv";
process.env.DATABASE_URL ||= "postgresql://test:test@localhost:5432/test";
const row: RegistrationCsvRow = {
  fullName: "Alice", email: "alice@example.com", createdAt: new Date("2026-12-01T00:00:00Z"),
  phoneNumber: "+628123456789", university: "ITS", faculty: "", ktmUrl: "https://example.com/id",
  paymentProofUrl: "https://example.com/receipt", price: 100000, isVerified: "PENDING", program: { title: "Program A" },
};

test("Deletion requires a current backup of the correct scope, checks after locks, then deletes only that scope", async () => {
  const { createTrainingDeleter } = await import("./training-deletion.service");
  const events: string[] = [];
  let rows = [row];
  let query: unknown;
  const database = { $transaction: async (callback: (tx: unknown) => Promise<unknown>) => callback({
    $queryRaw: async (sql: TemplateStringsArray) => { events.push(`lock ${sql.join("?")}`); return []; },
    training: { findUniqueOrThrow: async () => ({ id: "training" }), delete: async () => { events.push("delete training"); } },
    program: { findUniqueOrThrow: async () => ({ number: 1 }), delete: async () => { events.push("delete program"); } },
    registration: { findMany: async (options: unknown) => { query = options; events.push("read"); return rows; } },
  }) } as unknown as Parameters<typeof createTrainingDeleter>[0];
  const remove = createTrainingDeleter(database);
  await assert.rejects(remove("training", undefined, null), RegistrationBackupError);
  const trainingBackup = registrationBackupSnapshot("training", undefined, rows);
  await assert.rejects(remove("training", 1, trainingBackup), RegistrationBackupError);
  await assert.rejects(remove("other", undefined, trainingBackup), RegistrationBackupError);
  rows = [{ ...row, isVerified: "VERIFIED" }];
  await assert.rejects(remove("training", undefined, trainingBackup), RegistrationBackupError);
  rows = [row, { ...row, email: "bob@example.com" }];
  await assert.rejects(remove("training", undefined, trainingBackup), RegistrationBackupError);
  assert.equal(events.some(event => event.startsWith("delete")), false);
  rows = [row]; events.length = 0;
  await remove("training", 1, registrationBackupSnapshot("training", 1, rows));
  assert.deepEqual((query as { where: unknown }).where, { trainingId: "training", programNumber: 1 });
  assert.ok(events[0].includes('"Training"'));
  assert.ok(events[1].includes('"Program"'));
  assert.ok(events[2].includes('"Registration"'));
  assert.deepEqual(events.slice(-2), ["read", "delete program"]);
  events.length = 0;
  await remove("training", undefined, trainingBackup);
  assert.deepEqual(events.slice(-2), ["read", "delete training"]);
  rows = [];
  await remove("training", undefined, registrationBackupSnapshot("training", undefined, []));
});
