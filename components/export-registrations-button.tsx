"use client";
import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { downloadRegistrations } from "@/lib/download-registrations";

export default function ExportRegistrationsButton({ trainingId }: { trainingId: string }) {
  const [exporting, setExporting] = useState(false);
  return <Button variant="outline" disabled={exporting} onClick={async () => {
    setExporting(true);
    try {
      await downloadRegistrations(trainingId);
    } catch (error) { toast.error(error instanceof Error ? error.message : "Ekspor CSV gagal."); }
    finally { setExporting(false); }
  }}>{exporting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}{exporting ? "Mengekstrak…" : "Extract To CSV"}</Button>;
}
