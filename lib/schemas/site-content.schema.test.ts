import { test } from "node:test";
import assert from "node:assert/strict";
import { siteContentSchema } from "./site-content.schema";
import { defaultSiteContent } from "../site-content-defaults";

test("Existing site defaults remain valid, including all six original research cards", () => {
  const content = siteContentSchema.parse(defaultSiteContent);
  assert.equal(content.research.cards.length, 6);
  assert.equal(content.team.imageUrl, "/about.jpg");
  assert.equal(content.who.imageUrl, "");
});
test("Cards can be added, reordered and removed without changing their identities", () => {
  const draft = structuredClone(defaultSiteContent);
  draft.research.cards.reverse();
  draft.research.cards.push({ id: "new", title: "New area", caption: "Description", icon: "Wind" });
  assert.equal(siteContentSchema.parse(draft).research.cards[0].id, "area-6");
  draft.research.cards = [];
  assert.deepEqual(siteContentSchema.parse(draft).research.cards, []);
});
test("Content rejects invalid icons, duplicate card IDs and empty required copy", () => {
  const draft = structuredClone(defaultSiteContent);
  draft.research.cards.push({ ...draft.research.cards[0] });
  assert.equal(siteContentSchema.safeParse(draft).success, false);
  assert.equal(siteContentSchema.safeParse({ ...defaultSiteContent, who: { ...defaultSiteContent.who, content: " " } }).success, false);
  const invalid = structuredClone(defaultSiteContent) as unknown as { research: { cards: { icon: string }[] } };
  invalid.research.cards[0].icon = "untrusted-icon";
  assert.equal(siteContentSchema.safeParse(invalid).success, false);
});
test("Only uploaded Cloudinary images, local images, or no image are accepted", () => {
  for (const imageUrl of ["https://res.cloudinary.com/demo/image/upload/photo.jpg", "/about.jpg", ""]) {
    assert.equal(siteContentSchema.safeParse({ ...defaultSiteContent, who: { ...defaultSiteContent.who, imageUrl } }).success, true);
  }
  for (const imageUrl of ["https://example.com/photo.jpg", "javascript:alert(1)", "//example.com/photo.jpg"]) {
    assert.equal(siteContentSchema.safeParse({ ...defaultSiteContent, who: { ...defaultSiteContent.who, imageUrl } }).success, false);
  }
});
