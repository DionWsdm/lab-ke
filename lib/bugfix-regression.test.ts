import { test } from "node:test";
import assert from "node:assert/strict";
import { publicTrainingSelect } from "./training-public";
import { toWibDateTimeLocal, fromWibDateTimeLocal, formatWibDate, validateDateRange } from "./wib-date";
import { isRegistrationOpen } from "./registration-period";
import { paginationRange } from "./pagination-range";
import { cloudinaryAsset } from "./cloudinary-asset";
import { createTrainingSchema, updateTrainingSchema } from "./schemas/training.schema";
import { createModuleSchema, updateModuleSchema } from "./schemas/module.schema";
import { useRegistrationStore } from "../stores/registrationStore";
import type { TrainingStore } from "../interfaces/interface";

test("Public training selection excludes training links, templates and program invitations", () => {
  for (const key of ["links", "registVerifiedBody", "registVerifiedSubject", "registReceivedBody", "registRejectedBody"]) assert.equal(key in publicTrainingSelect, false);
  assert.equal("groupUrl" in publicTrainingSelect.programs.select, false);
});
test("Drafts, uploads and selected program stay isolated and restore when returning to a training", () => {
  useRegistrationStore.getState().clear();
  const program = { number: 1, title: "A program", price: 100000, regisStartDate: new Date(), regisEndDate: new Date(), startDate: new Date(), endDate: new Date() };
  const trainingA = { id: "A", title: "A", programs: [program] } as TrainingStore;
  const trainingB = { id: "B", title: "B", programs: [{ ...program, title: "B program", price: 250000 }] } as TrainingStore;
  const a = useRegistrationStore.getState();
  a.setTraining(trainingA); a.setEmail("a@example.com"); a.setSelectedProgram(program);
  const proof = new File(["receipt"], "receipt-a.pdf"); a.setPaymentProof(proof);
  a.setTraining(trainingB);
  assert.equal(useRegistrationStore.getState().email, "");
  assert.equal(useRegistrationStore.getState().selectedProgram.number, 0);
  assert.equal(useRegistrationStore.getState().paymentProof, null);
  a.setEmail("b@example.com"); a.setSelectedProgram(trainingB.programs[0]);
  a.setTraining(trainingA);
  assert.equal(useRegistrationStore.getState().email, "a@example.com");
  assert.equal(useRegistrationStore.getState().paymentProof, proof);
  a.setTraining(trainingB);
  assert.equal(useRegistrationStore.getState().email, "b@example.com");
  assert.equal(useRegistrationStore.getState().selectedProgram.price, 250000);
  a.clear();
});
test("WIB datetime round-trips independently of the browser/system timezone", () => {
  const original = "2026-11-22T00:00:00.000Z";
  assert.equal(toWibDateTimeLocal(original), "2026-11-22T07:00");
  assert.equal(fromWibDateTimeLocal(toWibDateTimeLocal(original)).toISOString(), original);
  assert.ok(formatWibDate(original).includes("07.00"));
  assert.ok(formatWibDate(original).endsWith("WIB"));
});
test("Pagination visits every item exactly once and clamps after deletion", () => {
  for (let total = 0; total < 30; total++) {
    const data = Array.from({ length: total }, (_, index) => index);
    const { totalPages } = paginationRange(total, 3, 1);
    const visited = Array.from({ length: totalPages }, (_, index) => {
      const range = paginationRange(total, 3, index + 1);
      return data.slice(range.start, range.end);
    }).flat();
    assert.deepEqual(visited, data);
  }
  assert.equal(paginationRange(3, 3, 4).currentPage, 1);
});
test("Registration opens at the start and rejects before start and at/after end", () => {
  const start = new Date("2026-11-22T00:00:00Z"), end = new Date("2026-11-23T00:00:00Z");
  assert.equal(isRegistrationOpen(start, end, new Date(start.getTime() - 1)), false);
  assert.equal(isRegistrationOpen(start, end, start), true);
  assert.equal(isRegistrationOpen(start, end, new Date(end.getTime() - 1)), true);
  assert.equal(isRegistrationOpen(start, end, end), false);
});
test("Program schemas reject reversed or equal event/registration dates; training no longer owns registration dates", () => {
  const start = "2026-11-22T00:00:00Z", end = "2026-11-23T00:00:00Z";
  for (const invalidEnd of [start, "2026-11-21T00:00:00Z"]) {
    assert.equal(createTrainingSchema.safeParse({ title: "A", location: "Online" }).success, true);
    assert.equal(updateModuleSchema.safeParse({ regisStartDate: start, regisEndDate: invalidEnd }).success, false);
    assert.equal(createModuleSchema.safeParse({ title: "A", price: 100, groupUrl: "https://example.com", startDate: start, endDate: end, regisStartDate: start, regisEndDate: invalidEnd }).success, false);
    assert.equal(createModuleSchema.safeParse({ title: "A", price: 100, groupUrl: "https://example.com", regisStartDate: start, regisEndDate: end, startDate: start, endDate: invalidEnd }).success, false);
    assert.equal(updateModuleSchema.safeParse({ startDate: start, endDate: invalidEnd }).success, false);
  }
  assert.equal(validateDateRange(start, end), null);
  assert.equal(updateTrainingSchema.safeParse({ registVerifiedBody: "Template" }).success, true);
  assert.equal(updateModuleSchema.safeParse({ title: "Updated" }).success, true);
});
test("Cloudinary cleanup extracts folder/public_id and preserves raw file extensions", () => {
  assert.deepEqual(cloudinaryAsset("https://res.cloudinary.com/lab/image/upload/v123/labke-staffs/photo.jpg"), { publicId: "labke-staffs/photo", resourceType: "image", type: "upload" });
  assert.deepEqual(cloudinaryAsset("https://res.cloudinary.com/lab/raw/upload/v123/folder/proof.pdf"), { publicId: "folder/proof.pdf", resourceType: "raw", type: "upload" });
  assert.equal(cloudinaryAsset("/about.jpg"), null);
  assert.throws(() => cloudinaryAsset("https://example.com/photo.jpg"));
});
