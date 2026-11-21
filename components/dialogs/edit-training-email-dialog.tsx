"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { TrainingEmailTemplates } from "./training-email-templates";
import { defaultRegistrationEmails, effectiveEmailTemplates, type EmailTemplates, type StoredEmailTemplates } from "@/lib/registration-email-templates";

export default function EditTrainingEmailDialog({ trainingId, templates }: { trainingId: string; templates: StoredEmailTemplates }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<EmailTemplates>(() => effectiveEmailTemplates(templates));
  const [saving, setSaving] = useState(false);
  const router = useRouter();
  return <Dialog open={open} onOpenChange={(next) => { if (saving) return; if (next) setValue(effectiveEmailTemplates(templates)); setOpen(next); }}>
    <DialogTrigger asChild><Button variant="outline" className="w-full">Edit Template Email</Button></DialogTrigger>
    <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl"><DialogHeader><DialogTitle>Template email training</DialogTitle><DialogDescription>Subject dan isi di bawah adalah template yang digunakan saat ini. Token diganti dengan data peserta ketika dikirim.</DialogDescription></DialogHeader>
      <form onSubmit={async (event) => {
        event.preventDefault(); setSaving(true);
        try {
          // Keep default fields inherited so future default changes still apply.
          const payload = Object.fromEntries(Object.entries(value).map(([key, text]) => [key, text.trim() === defaultRegistrationEmails[key as keyof EmailTemplates].trim() ? "" : text]));
          const response = await fetch(`/api/admin/training/${trainingId}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), credentials: "include" });
          if (!response.ok) throw new Error("Template email gagal disimpan.");
          toast.success("Template email berhasil disimpan"); setOpen(false); router.refresh();
        } catch (error) { toast.error(error instanceof Error ? error.message : "Gagal menyimpan"); }
        finally { setSaving(false); }
      }} className="space-y-4"><fieldset disabled={saving}><TrainingEmailTemplates value={value} onChange={setValue} /></fieldset><div className="flex flex-wrap justify-between gap-3"><Button type="button" variant="outline" disabled={saving} onClick={() => setValue({ ...defaultRegistrationEmails })}>Gunakan semua default</Button><Button type="submit" disabled={saving}>{saving ? "Menyimpan…" : "Simpan template email"}</Button></div></form>
    </DialogContent>
  </Dialog>;
}
