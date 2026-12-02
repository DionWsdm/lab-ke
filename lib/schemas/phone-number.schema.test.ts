import { test } from "node:test";
import assert from "node:assert/strict";
import { phoneNumberSchema } from "./phone-number.schema";
import { createRegistrationSchema } from "./registration.schema";

test("Local and international numbers retain an optional leading plus", () => {
  for (const phone of ["081234567890", "+6281234567890", "+62812345678901", "+123456789012345", "1234567890"]) assert.equal(phoneNumberSchema.parse(phone), phone);
  assert.equal(phoneNumberSchema.parse(" +6281234567890 "), "+6281234567890");
});
test("Rejects misplaced/repeated plus, letters and invalid digit lengths", () => {
  for (const phone of ["++6281234567890", "62812+34567890", "08123abc7890", "123456789", "+1234567890123456", "+", ""]) assert.equal(phoneNumberSchema.safeParse(phone).success, false);
});
test("Registration validation accepts plus-prefixed phone numbers longer than the old 13-character limit", () => {
  const result = createRegistrationSchema.safeParse({
    trainingId: "9a711ba1-9260-4c6c-9b70-63e8287bca6c", email: "test@example.com", phoneNumber: "+62812345678901",
    fullName: "Participant", university: "ITS", faculty: "Engineering", major: "Electrical Engineering",
    ktm: new File(["id"], "ktm.jpg", { type: "image/jpeg" }),
    paymentProof: new File(["proof"], "proof.jpg", { type: "image/jpeg" }), programNumber: 1,
  });
  assert.equal(result.success, true);
  if (result.success) assert.equal(result.data.phoneNumber, "+62812345678901");
});
