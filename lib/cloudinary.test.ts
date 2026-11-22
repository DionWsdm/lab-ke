import { test, mock } from "node:test";
import assert from "node:assert/strict";
import cloudinary, { deleteFromCloud, deleteManyFromCloud } from "./cloudinary";

test("Cleanup sends public_id/resource_type, deduplicates assets and attempts all deletions", async () => {
  const calls: { id: unknown; options: unknown }[] = [];
  const destroy = mock.method(cloudinary.uploader, "destroy", async (...args: unknown[]) => { calls.push({ id: args[0], options: args[1] }); return { result: "ok" }; });
  try {
    const a = "https://res.cloudinary.com/lab/image/upload/v123/folder/a.jpg";
    const b = "https://res.cloudinary.com/lab/raw/upload/v123/folder/b.pdf";
    await deleteManyFromCloud([a, a, b]);
    assert.equal(calls.length, 2);
    assert.deepEqual(calls[0], { id: "folder/a", options: { resource_type: "image", type: "upload", invalidate: true } });
    assert.deepEqual(calls[1], { id: "folder/b.pdf", options: { resource_type: "raw", type: "upload", invalidate: true } });
    destroy.mock.mockImplementation(async (...args: unknown[]) => { if (args[0] === "folder/a") throw new Error("Cloud error"); calls.push({ id: args[0], options: args[1] }); return { result: "ok" }; });
    await assert.rejects(deleteManyFromCloud([a, b]), AggregateError);
    assert.equal(calls.length, 3);
    await deleteFromCloud("/about.jpg");
    assert.equal(calls.length, 3);
  } finally { destroy.mock.restore(); }
});
