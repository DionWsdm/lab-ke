import { adminRequest } from "./admin-request";

export async function downloadRegistrations(trainingId: string, programNumber?: number) {
  const suffix = programNumber === undefined ? "" : `?programNumber=${programNumber}`;
  const response = await adminRequest(`/api/admin/training/${trainingId}/registrations/export${suffix}`, { credentials: "include", cache: "no-store" });
  if (!response.headers.get("Content-Type")?.includes("text/csv")) throw new Error("Respons ekspor CSV tidak valid. Penghapusan dibatalkan.");
  const snapshot = response.headers.get("X-Registration-Backup");
  if (!snapshot) throw new Error("Backup CSV belum dapat diverifikasi. Penghapusan dibatalkan.");
  const url = URL.createObjectURL(await response.blob());
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `pendaftar-training-${trainingId}${programNumber === undefined ? "" : `-program-${programNumber}`}.csv`;
  document.body.appendChild(anchor);
  try { anchor.click(); } finally { anchor.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); }
  return snapshot;
}

export async function deleteAfterRegistrationBackup(trainingId: string, programNumber?: number, onStage: (stage: string) => void = () => {}) {
  onStage("Mengunduh CSV…");
  const snapshot = await downloadRegistrations(trainingId, programNumber);
  onStage("Menghapus…");
  const suffix = programNumber === undefined ? "" : `/program/${programNumber}`;
  await adminRequest(`/api/admin/training/${trainingId}${suffix}`, {
    method: "DELETE", credentials: "include", headers: { "X-Registration-Backup": snapshot },
  });
}
