import { test } from "node:test";
import assert from "node:assert/strict";
import { getTrainingRegistrationPeriod, hasOpenProgram } from "./registration-period";
import { createModuleSchema } from "./schemas/module.schema";

const programs = [
  { regisStartDate: "2026-12-10T00:00:00Z", regisEndDate: "2026-12-15T00:00:00Z" },
  { regisStartDate: "2026-12-01T00:00:00Z", regisEndDate: "2026-12-05T00:00:00Z" },
];
test("Training range uses earliest registration start and latest registration end, independent of ordering", () => {
  assert.deepEqual(getTrainingRegistrationPeriod(programs), {
    regisStartDate: new Date("2026-12-01T00:00:00Z"), regisEndDate: new Date("2026-12-15T00:00:00Z"),
  });
  assert.deepEqual(getTrainingRegistrationPeriod([...programs].reverse()), getTrainingRegistrationPeriod(programs));
  assert.deepEqual(getTrainingRegistrationPeriod([]), { regisStartDate: null, regisEndDate: null });
});
test("Registration availability follows individual programs, including gaps and exact boundaries", () => {
  for (const [date, open] of [
    ["2026-11-30T23:59:59Z", false], ["2026-12-01T00:00:00Z", true],
    ["2026-12-05T00:00:00Z", false], ["2026-12-08T00:00:00Z", false],
    ["2026-12-10T00:00:00Z", true], ["2026-12-15T00:00:00Z", false],
  ] as const) assert.equal(hasOpenProgram(programs, new Date(date)), open, date);
  assert.equal(hasOpenProgram([], new Date()), false);
  assert.equal(hasOpenProgram(programs.map(p => ({ regisStartDate: new Date(p.regisStartDate), regisEndDate: new Date(p.regisEndDate) })), new Date("2026-12-11T00:00:00Z")), true);
});
test("Program requires its own registration window independently from event dates", () => {
  const event = { title: "A", price: 100, groupUrl: "https://example.com", startDate: "2026-12-20T00:00:00Z", endDate: "2026-12-21T00:00:00Z" };
  assert.equal(createModuleSchema.safeParse(event).success, false);
  assert.equal(createModuleSchema.safeParse({ ...event, ...programs[0] }).success, true);
});
