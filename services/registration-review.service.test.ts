import { test } from "node:test";
import assert from "node:assert/strict";
// The injected database never opens a connection or sends real emails.
process.env.DATABASE_URL ||= "postgresql://test:test@localhost:5432/test";

test("SMTP failure keeps PENDING; concurrent reviews cannot send twice; email precedes status write", async () => {
  const { createRegistrationReviewer, isReviewLockConflict } = await import("./registration-review.service");
  assert.equal(isReviewLockConflict({ meta: { driverAdapterError: { cause: { originalCode: "55P03" } } } }), true);
  assert.equal(isReviewLockConflict(new Error("SMTP error")), false);
  let locked = false;
  let status = "PENDING";
  const events: string[] = [];
  const database = {
    $transaction: async (callback: (tx: unknown) => Promise<unknown>) => {
      let ownsLock = false;
      const tx = {
        $queryRaw: async () => {
          if (locked) throw Object.assign(new Error("Locked"), { code: "P2010", meta: { code: "55P03" } });
          locked = true; ownsLock = true; events.push("lock"); return [];
        },
        registration: {
          findUniqueOrThrow: async () => ({ isVerified: status, fullName: "Alice", training: { title: "Training", links: [] }, program: {} }),
          update: async ({ data }: { data: { isVerified: string } }) => { events.push("save"); status = data.isVerified; return { isVerified: status }; },
        },
      };
      try { return await callback(tx); }
      finally { if (ownsLock) locked = false; }
    },
  } as unknown as Parameters<typeof createRegistrationReviewer>[0];
  const failing = createRegistrationReviewer(database, { sendRegistVerified: async () => { throw new Error("SMTP down"); }, sendRegistRejected: async () => { throw new Error("SMTP down"); } });
  await assert.rejects(failing("id", "alice@example.com", "VERIFIED"), /SMTP down/);
  await assert.rejects(failing("id", "alice@example.com", "REJECTED"), /SMTP down/);
  assert.equal(status, "PENDING"); assert.equal(locked, false); assert.ok(!events.includes("save"));
  let release!: () => void;
  let started!: () => void;
  const sending = new Promise<void>((resolve) => { started = resolve; });
  const gate = new Promise<void>((resolve) => { release = resolve; });
  let sends = 0;
  const send = async () => { sends++; events.push("send"); started(); await gate; };
  const review = createRegistrationReviewer(database, { sendRegistVerified: send, sendRegistRejected: send });
  const first = review("id", "alice@example.com", "VERIFIED");
  await sending;
  assert.equal(status, "PENDING");
  await assert.rejects(review("id", "alice@example.com", "REJECTED"), isReviewLockConflict);
  release(); await first;
  assert.equal(status, "VERIFIED"); assert.equal(sends, 1);
  assert.deepEqual(events.slice(-3), ["lock", "send", "save"]);
  await assert.rejects(review("id", "alice@example.com", "REJECTED"), /sudah diproses/);
  assert.equal(sends, 1);
});
