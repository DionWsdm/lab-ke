import { adminRequest } from "./admin-request";

export async function downloadRegistrations(trainingId: string, programNumber?: number) {
  const suffix = programNumber === undefined ? "" : `?programNumber=${programNumber}`;
  const response = await adminRequest(`/api/admin/training/${trainingId}/registrations/export${suffix}`, { credentials: "include", cache: "no-store" });
  if (!response.headers.get("Content-Type")?.includes("text/csv")) throw new Error("Respons ekspor CSV tidak valid. Silakan coba lagi.");
  const url = URL.createObjectURL(await response.blob());
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `pendaftar-training-${trainingId}${programNumber === undefined ? "" : `-program-${programNumber}`}.csv`;
  document.body.appendChild(anchor);
  try { anchor.click(); } finally { anchor.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); }
}
