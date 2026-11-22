import { test, mock } from "node:test";
import assert from "node:assert/strict";
import { adminRequest } from "./admin-request";
import { isAdminSessionExpired } from "./admin-session-response";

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

function redirectedResponse(body: string, status: number, url: string, contentType = "application/json") {
  const response = new Response(body, { status, headers: { "Content-Type": contentType } });
  Object.defineProperties(response, { redirected: { value: true }, url: { value: url } });
  return response;
}

test("Successful canonical API redirects do not produce a false session-expired error", async () => {
  const response = redirectedResponse(JSON.stringify({ id: 1 }), 201, "https://example.com/api/admin/achievement");
  const fetchMock = mock.method(globalThis, "fetch", async () => response);
  try {
    assert.equal(isAdminSessionExpired(response), false);
    const result = await adminRequest("https://example.com/api/admin/achievement/", { method: "POST" });
    assert.equal(result.status, 201);
    assert.deepEqual(await result.json(), { id: 1 });
  } finally { fetchMock.mock.restore(); }
});

test("Validation errors after a canonical redirect keep the real backend explanation", async () => {
  const fetchMock = mock.method(globalThis, "fetch", async () => redirectedResponse(JSON.stringify({ errors: { title: ["Judul wajib diisi"] } }), 422, "https://example.com/api/admin/achievement"));
  try { await assert.rejects(adminRequest("https://example.com/api/admin/achievement/"), /Judul wajib diisi/); }
  finally { fetchMock.mock.restore(); }
});

test("Actual login redirects are recognized, including query strings and trailing slashes", async () => {
  const fetchMock = mock.method(globalThis, "fetch");
  try {
    for (const path of ["/login", "/login/?next=/admin", "/admin/login"]) {
      fetchMock.mock.mockImplementation(async () => redirectedResponse("<html>Login</html>", 200, `https://example.com${path}`, "text/html"));
      await assert.rejects(adminRequest("https://example.com/api/admin/staff"), /Sesi admin berakhir/);
    }
  } finally { fetchMock.mock.restore(); }
});

test("Unexpected HTML responses are rejected without falsely claiming the session expired", async () => {
  const fetchMock = mock.method(globalThis, "fetch", async () => redirectedResponse("<html>Other page</html>", 200, "https://example.com/other", "text/html"));
  try { await assert.rejects(adminRequest("https://example.com/api/admin/staff"), /Respons API tidak valid/); }
  finally { fetchMock.mock.restore(); }
});
