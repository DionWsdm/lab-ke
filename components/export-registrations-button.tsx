"use client";
import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { isAdminSessionExpired } from "@/lib/admin-session-response";

export default function ExportRegistrationsButton({ trainingId }: { trainingId: string }) {
  const [exporting, setExporting] = useState(false);
  return <Button variant="outline" disabled={exporting} onClick={async () => {
    setExporting(true);
    try {
      const response = await fetch(`/api/admin/training/${trainingId}/registrations/export`, { credentials: "include", cache: "no-store" });
      if (isAdminSessionExpired(response)) throw new Error("Sesi admin berakhir. Silakan login kembali.");
      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || "Ekspor CSV gagal.");
      }
      if (!response.headers.get("Content-Type")?.includes("text/csv")) throw new Error("Respons ekspor tidak valid. Silakan coba lagi.");
      const url = URL.createObjectURL(await response.blob());
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `pendaftar-training-${trainingId}.csv`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) { toast.error(error instanceof Error ? error.message : "Ekspor CSV gagal."); }
    finally { setExporting(false); }
  }}>{exporting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}{exporting ? "Mengekstrak…" : "Extract To CSV"}</Button>;
}
