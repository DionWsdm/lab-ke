import { test } from "node:test";
import assert from "node:assert/strict";
import { registrationEmailSchema } from "./registration-email";
import { defaultRegistrationEmails, effectiveEmailTemplates, emailValues, renderRegistrationEmail } from "./registration-email-templates";
import { trainingLinksSchema } from "./schemas/training-links.schema";

test("Email identity ignores casing and surrounding whitespace", () => {
  assert.equal(registrationEmailSchema.parse("  Alice@Example.COM  "), "alice@example.com");
  assert.equal(registrationEmailSchema.safeParse("bad-email").success, false);
});
test("Effective editor content shows defaults for empty fields and retains custom fields", () => {
  const templates = effectiveEmailTemplates({ registReceivedBody: " ", registVerifiedBody: "Custom {participantName}", registRejectedBody: null });
  assert.equal(templates.registReceivedBody, defaultRegistrationEmails.registReceivedBody);
  assert.equal(templates.registRejectedBody, defaultRegistrationEmails.registRejectedBody);
  assert.equal(templates.registVerifiedBody, "Custom {participantName}");
});
test("Only the verified default email renders all training links in order", () => {
  const links = [{ title: "Guide", url: "https://example.com/guide" }, { title: "Materials", url: "https://example.com/materials" }];
  for (const kind of ["Received", "Verified", "Rejected"] as const) {
    const values = emailValues("Alice", "Training", "Admin: 08123", links, kind);
    const text = renderRegistrationEmail(defaultRegistrationEmails[`regist${kind}Body`], values);
    assert.equal(text.includes("Guide:\nhttps://example.com/guide\n\nMaterials:\nhttps://example.com/materials"), kind === "Verified");
    assert.ok(!text.includes("InstallPVsystTrainingKE"));
    assert.ok(text.includes("Admin: 08123"));
  }
});
test("Training links in existing custom subjects and bodies stay empty until verification", () => {
  const links = [{ title: "Private materials", url: "https://example.com/private" }];
  for (const kind of ["Received", "Rejected"] as const) {
    const values = emailValues("Alice", "Training", null, links, kind);
    assert.equal(renderRegistrationEmail("Links: {trainingLinks}", values), "Links: ");
  }
  // An omitted status must also withhold links.
  assert.equal(renderRegistrationEmail("{trainingLinks}", emailValues("Alice", "Training", null, links)), "");
  assert.ok(!defaultRegistrationEmails.registReceivedBody.includes("{trainingLinks}"));
  assert.ok(!defaultRegistrationEmails.registRejectedBody.includes("{trainingLinks}"));
});
test("Missing training links render empty and substituted values are not recursively expanded", () => {
  assert.equal(renderRegistrationEmail("{trainingLinks}", emailValues("Alice", "Training")), "");
  assert.equal(renderRegistrationEmail("{participantName}", emailValues("{trainingTitle}", "Training")), "{trainingTitle}");
});
test("Training links require both a title and an HTTP(S) URL", () => {
  assert.equal(trainingLinksSchema.safeParse([{ title: "Guide", url: "https://example.com" }]).success, true);
  for (const link of [{ title: "", url: "https://example.com" }, { title: "Guide", url: "javascript:alert(1)" }, { title: "Guide", url: "invalid" }]) assert.equal(trainingLinksSchema.safeParse([link]).success, false);
});
