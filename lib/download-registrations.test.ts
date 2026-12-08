import { test } from "node:test";
import assert from "node:assert/strict";
import { deleteAfterRegistrationBackup } from "./download-registrations";

test("CSV must finish loading and download must start before DELETE; export failures prevent deletion", async () => {
  const previousFetch = globalThis.fetch;
  const previousDocument = Object.getOwnPropertyDescriptor(globalThis, "document");
  const events: string[] = [];
  let exportResponse: () => Response = () => new Response("\uFEFFNama\r\nAlice\r\n", { headers: { "Content-Type": "text/csv", "X-Registration-Backup": "snapshot" } });
  let clickFails = false;
  const anchor = { href: "", download: "", click() { events.push("download"); if (clickFails) throw new Error("Download failed"); }, remove() {} };
  Object.defineProperty(globalThis, "document", { configurable: true, value: { createElement: () => anchor, body: { appendChild() {} } } });
  globalThis.fetch = async (input, init) => {
    if (init?.method === "DELETE") {
      events.push("delete");
      assert.equal(new Headers(init.headers).get("X-Registration-Backup"), "snapshot");
      assert.equal(input, "/api/admin/training/id/program/2");
      return new Response(null, { status: 204 });
    }
    events.push("export");
    assert.equal(input, "/api/admin/training/id/registrations/export?programNumber=2");
    return exportResponse();
  };
  try {
    await deleteAfterRegistrationBackup("id", 2);
    assert.deepEqual(events, ["export", "download", "delete"]);
    assert.equal(anchor.download, "pendaftar-training-id-program-2.csv");
    for (const response of [
      () => new Response(JSON.stringify({ error: "Export failed" }), { status: 500, headers: { "Content-Type": "application/json" } }),
      () => new Response("Not CSV", { headers: { "Content-Type": "text/plain", "X-Registration-Backup": "snapshot" } }),
      () => new Response("CSV", { headers: { "Content-Type": "text/csv" } }),
      () => new Response(new ReadableStream({ start(controller) { controller.error(new Error("Interrupted download")); } }), { headers: { "Content-Type": "text/csv", "X-Registration-Backup": "snapshot" } }),
    ]) {
      exportResponse = response; events.length = 0;
      await assert.rejects(deleteAfterRegistrationBackup("id", 2));
      assert.deepEqual(events, ["export"]);
    }
    exportResponse = () => new Response("CSV", { headers: { "Content-Type": "text/csv", "X-Registration-Backup": "snapshot" } });
    clickFails = true; events.length = 0;
    await assert.rejects(deleteAfterRegistrationBackup("id", 2), /Download failed/);
    assert.deepEqual(events, ["export", "download"]);
  } finally {
    globalThis.fetch = previousFetch;
    if (previousDocument) Object.defineProperty(globalThis, "document", previousDocument);
    else Reflect.deleteProperty(globalThis, "document");
  }
});
