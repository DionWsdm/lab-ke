import { test } from "node:test";
import assert from "node:assert/strict";
import { downloadRegistrations } from "./download-registrations";

test("CSV export downloads training or program participants without a deletion backup token", async () => {
  const previousFetch = globalThis.fetch;
  const previousDocument = Object.getOwnPropertyDescriptor(globalThis, "document");
  const events: string[] = [];
  let exportResponse = () => new Response("\uFEFFNama\r\nAlice\r\n", { headers: { "Content-Type": "text/csv" } });
  let expectedSuffix = "";
  const anchor = { href: "", download: "", click() { events.push("download"); }, remove() {} };
  Object.defineProperty(globalThis, "document", { configurable: true, value: { createElement: () => anchor, body: { appendChild() {} } } });
  globalThis.fetch = async (input, init) => {
    assert.ok(!init?.method || init.method === "GET");
    assert.equal(input, `/api/admin/training/id/registrations/export${expectedSuffix}`);
    events.push("export");
    return exportResponse();
  };
  try {
    await downloadRegistrations("id");
    assert.deepEqual(events, ["export", "download"]);
    assert.equal(anchor.download, "pendaftar-training-id.csv");
    expectedSuffix = "?programNumber=2"; events.length = 0;
    await downloadRegistrations("id", 2);
    assert.deepEqual(events, ["export", "download"]);
    assert.equal(anchor.download, "pendaftar-training-id-program-2.csv");
    for (const response of [
      () => new Response(JSON.stringify({ error: "Export failed" }), { status: 500, headers: { "Content-Type": "application/json" } }),
      () => new Response("Not CSV", { headers: { "Content-Type": "text/plain" } }),
      () => new Response(new ReadableStream({ start(controller) { controller.error(new Error("Interrupted download")); } }), { headers: { "Content-Type": "text/csv" } }),
    ]) {
      exportResponse = response; events.length = 0;
      await assert.rejects(downloadRegistrations("id", 2));
      assert.deepEqual(events, ["export"]);
    }
  } finally {
    globalThis.fetch = previousFetch;
    if (previousDocument) Object.defineProperty(globalThis, "document", previousDocument);
    else Reflect.deleteProperty(globalThis, "document");
  }
});
