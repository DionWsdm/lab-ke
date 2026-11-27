import { test } from "node:test";
import assert from "node:assert/strict";
import { matchesRegistrant } from "./registrant-search";

const participant = { fullName: "Siti Nur Aisyah", email: "Siti@example.com", phoneNumber: "+62 812-3456-7890" };

test("Search supports partial names and emails regardless of case and surrounding spaces", () => {
  for (const query of ["nur aisyah", " SITI ", "SITI@EXAMPLE", "example.com"]) assert.equal(matchesRegistrant(participant, query), true);
});
test("Phone searches ignore number formatting", () => {
  for (const query of ["8123456", "+62 812", "3456-7890", "(812) 3456"]) assert.equal(matchesRegistrant(participant, query), true);
});
test("Empty search includes everyone and unmatched queries exclude the participant", () => {
  assert.equal(matchesRegistrant(participant, "  "), true);
  for (const query of ["Budi", "other@example.com", "99999", "a812", "---"]) assert.equal(matchesRegistrant(participant, query), false);
});
