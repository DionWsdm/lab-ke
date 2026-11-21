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
test("Every default email renders all training links in order without the fixed PVsyst guide", () => {
  const values = emailValues("Alice", "Training", "Admin: 08123", [{ title: "Guide", url: "https://example.com/guide" }, { title: "Materials", url: "https://example.com/materials" }]);
  for (const key of ["registReceivedBody", "registVerifiedBody", "registRejectedBody"] as const) {
    const text = renderRegistrationEmail(defaultRegistrationEmails[key], values);
    assert.ok(text.includes("Guide:\nhttps://example.com/guide\n\nMaterials:\nhttps://example.com/materials"));
    assert.ok(!text.includes("InstallPVsystTrainingKE"));
    assert.ok(text.includes("Admin: 08123"));
  }
});
test("Missing training links render empty and substituted values are not recursively expanded", () => {
  assert.equal(renderRegistrationEmail("{trainingLinks}", emailValues("Alice", "Training")), "");
  assert.equal(renderRegistrationEmail("{participantName}", emailValues("{trainingTitle}", "Training")), "{trainingTitle}");
});
test("Training links require both a title and an HTTP(S) URL", () => {
  assert.equal(trainingLinksSchema.safeParse([{ title: "Guide", url: "https://example.com" }]).success, true);
  for (const link of [{ title: "", url: "https://example.com" }, { title: "Guide", url: "javascript:alert(1)" }, { title: "Guide", url: "invalid" }]) assert.equal(trainingLinksSchema.safeParse([link]).success, false);
});
