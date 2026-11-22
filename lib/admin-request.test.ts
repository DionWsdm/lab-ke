import { test, mock } from "node:test";
import assert from "node:assert/strict";
import { adminRequest } from "./admin-request";

test("Admin forms reject validation/server errors and accept real success only", async () => {
  const fetchMock = mock.method(globalThis, "fetch");
  try {
    fetchMock.mock.mockImplementation(async () => new Response(JSON.stringify({ errors: { endDate: ["Tanggal akhir harus setelah tanggal mulai."] } }), { status: 422 }));
    await assert.rejects(adminRequest("https://example.com"), /Tanggal akhir harus setelah/);
    fetchMock.mock.mockImplementation(async () => new Response("Server unavailable", { status: 500 }));
    await assert.rejects(adminRequest("https://example.com"), /500/);
    fetchMock.mock.mockImplementation(async () => new Response(null, { status: 401 }));
    await assert.rejects(adminRequest("https://example.com"), /Sesi admin berakhir/);
    fetchMock.mock.mockImplementation(async () => new Response(null, { status: 204 }));
    assert.equal((await adminRequest("https://example.com")).status, 204);
  } finally { fetchMock.mock.restore(); }
});
