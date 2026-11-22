"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowDown, ArrowUp, Plus, Save, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { researchIcons, researchIconNames } from "@/lib/research-icons";
import { siteContentSchema, type SiteContentInput } from "@/lib/schemas/site-content.schema";
import { isAdminSessionExpired } from "@/lib/admin-session-response";

type Upload = { file: File; preview: string };
type Section = SiteContentInput["who"];
const panel = "rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7";
const label = "flex min-w-0 flex-col gap-2 text-sm font-medium text-gray-700";

function SectionEditor({ sectionKey, value, onChange, upload, onUpload }: { sectionKey: "who" | "team"; value: Section; onChange: (next: Section) => void; upload?: Upload; onUpload: (upload?: Upload) => void }) {
  const fileInput = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  const preview = upload?.preview || value.imageUrl;
  return <section className={panel}>
    <h2 className="mb-5 text-lg font-bold text-gray-900">{sectionKey === "who" ? "Who Are We" : "About Energy Conversion Team"}</h2>
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-5">
        <label className={label}>Judul section<Input required maxLength={200} value={value.title} onChange={(e) => onChange({ ...value, title: e.target.value })} /></label>
        <label className={label}>Caption / konten teks<Textarea required rows={8} maxLength={20000} value={value.content} onChange={(e) => onChange({ ...value, content: e.target.value })} /><span className="text-xs font-normal text-gray-500">Baris baru akan dipertahankan pada halaman publik.</span></label>
      </div>
      <div className="min-w-0 space-y-4">
        {preview ? <Image src={preview} alt={value.imageAlt || value.title} width={800} height={500} unoptimized={!!upload} className="h-56 w-full rounded-lg border bg-gray-50 object-contain" /> : <div className="flex h-40 items-center justify-center rounded-lg border border-dashed text-sm text-gray-400">Belum ada gambar</div>}
        <label className={label}>Ganti / unggah gambar<Input ref={fileInput} type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 5 * 1024 * 1024) { setError("Pilih JPG, PNG, atau WebP maksimal 5 MB."); e.target.value = ""; return; }
          setError(""); onUpload({ file, preview: URL.createObjectURL(file) });
        }} /><span className="text-xs font-normal text-gray-500">JPG, PNG, atau WebP; maksimal 5 MB. Gambar diunggah saat menyimpan.</span></label>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        {upload && <p className="break-words text-xs text-gray-500">Dipilih: {upload.file.name}</p>}
        <label className={label}>Deskripsi gambar (alt text)<Input maxLength={300} value={value.imageAlt} onChange={(e) => onChange({ ...value, imageAlt: e.target.value })} /></label>
        {preview && <Button type="button" variant="outline" onClick={() => { onChange({ ...value, imageUrl: "" }); onUpload(undefined); if (fileInput.current) fileInput.current.value = ""; setError(""); }}><Trash2 className="h-4 w-4" /> Hapus gambar</Button>}
      </div>
    </div>
  </section>;
}

export default function ContentEditor({ initial }: { initial: SiteContentInput }) {
  const [content, setContent] = useState(initial);
  const [whoUpload, setWhoUpload] = useState<Upload>();
  const [teamUpload, setTeamUpload] = useState<Upload>();
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0);
  const router = useRouter();
  useEffect(() => () => { if (whoUpload) URL.revokeObjectURL(whoUpload.preview); }, [whoUpload]);
  useEffect(() => () => { if (teamUpload) URL.revokeObjectURL(teamUpload.preview); }, [teamUpload]);
  const updateResearch = (next: Partial<SiteContentInput["research"]>) => setContent((previous) => ({ ...previous, research: { ...previous.research, ...next } }));
  const moveCard = (index: number, direction: number) => {
    const cards = [...content.research.cards];
    [cards[index], cards[index + direction]] = [cards[index + direction], cards[index]];
    updateResearch({ cards });
  };
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setMessage("");
    const validated = siteContentSchema.safeParse(content);
    if (!validated.success) { setError(validated.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join("; ")); return; }
    setSaving(true);
    try {
      const form = new FormData();
      form.append("content", JSON.stringify(validated.data));
      if (whoUpload) form.append("whoImage", whoUpload.file);
      if (teamUpload) form.append("teamImage", teamUpload.file);
      const response = await fetch("/api/admin/site-content", { method: "PUT", body: form, credentials: "include" });
      if (isAdminSessionExpired(response)) throw new Error("Sesi admin berakhir. Silakan login kembali.");
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Konten gagal disimpan.");
      setContent(siteContentSchema.parse(result.data));
      setWhoUpload(undefined); setTeamUpload(undefined); setVersion((value) => value + 1);
      setMessage("Konten berhasil disimpan dan telah diperbarui pada halaman publik.");
      router.refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Konten gagal disimpan."); }
    finally { setSaving(false); }
  }

  return <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
    <header className="mb-7"><p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#8B1A1A]">Pengelolaan website</p><h1 className="text-2xl font-bold sm:text-3xl">Konten Website</h1><p className="mt-3 text-sm leading-relaxed text-gray-500">Atur section Home dan Who Are We. Simpan perubahan untuk menampilkannya kepada pengunjung.</p><div className="mt-3 flex gap-4 text-sm text-[#8B1A1A]"><Link href="/" target="_blank" rel="noreferrer" className="underline">Lihat Home</Link><Link href="/who-are-we" target="_blank" rel="noreferrer" className="underline">Lihat Who Are We</Link></div></header>
    <form onSubmit={save}>
      <fieldset disabled={saving} className="min-w-0 space-y-6 disabled:opacity-70">
        <section className={panel}>
          <h2 className="text-lg font-bold">Core Research Areas</h2><p className="mb-5 mt-1 text-sm text-gray-500">Card ditampilkan sesuai urutan di bawah ini.</p>
          <div className="mb-6 grid gap-5 sm:grid-cols-2"><label className={label}>Judul section<Input required maxLength={200} value={content.research.title} onChange={(e) => updateResearch({ title: e.target.value })} /></label><label className={label}>Caption section (opsional)<Textarea maxLength={5000} value={content.research.caption} onChange={(e) => updateResearch({ caption: e.target.value })} /></label></div>
          <div className="space-y-4">{content.research.cards.map((card, index) => {
            const Icon = researchIcons[card.icon];
            const update = (next: Partial<typeof card>) => updateResearch({ cards: content.research.cards.map((item) => item.id === card.id ? { ...item, ...next } : item) });
            return <div key={card.id} className="rounded-xl border border-gray-200 bg-gray-50/60 p-4 sm:p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-3"><span className="rounded-lg bg-red-50 p-3 text-[#8B1A1A]"><Icon className="h-5 w-5" /></span><h3 className="text-sm font-semibold">Card {index + 1}</h3></div><div className="flex gap-1"><Button type="button" variant="ghost" disabled={index === 0} aria-label={`Naikkan card ${index + 1}`} onClick={() => moveCard(index, -1)}><ArrowUp className="h-4 w-4" /></Button><Button type="button" variant="ghost" disabled={index === content.research.cards.length - 1} aria-label={`Turunkan card ${index + 1}`} onClick={() => moveCard(index, 1)}><ArrowDown className="h-4 w-4" /></Button><Button type="button" variant="ghost" aria-label={`Hapus card ${index + 1}`} onClick={() => updateResearch({ cards: content.research.cards.filter((item) => item.id !== card.id) })}><Trash2 className="h-4 w-4 text-red-700" /></Button></div></div>
              <div className="grid gap-4 sm:grid-cols-[1fr_200px]"><label className={label}>Judul card<Input required maxLength={200} value={card.title} onChange={(e) => update({ title: e.target.value })} /></label><label className={label}>Ikon<select className="h-9 rounded-md border border-gray-200 bg-white px-3" value={card.icon} onChange={(e) => update({ icon: e.target.value as typeof card.icon })}>{researchIconNames.map((name) => <option key={name} value={name}>{name}</option>)}</select></label></div>
              <label className={`${label} mt-4`}>Caption card<Textarea required maxLength={5000} rows={4} value={card.caption} onChange={(e) => update({ caption: e.target.value })} /></label>
            </div>;
          })}</div>
          {!content.research.cards.length && <p className="mb-4 rounded-lg bg-gray-50 p-4 text-sm text-gray-500">Belum ada card. Tambahkan card untuk menampilkan area riset.</p>}
          <Button type="button" variant="outline" className="mt-5" disabled={content.research.cards.length >= 50} onClick={() => updateResearch({ cards: [...content.research.cards, { id: crypto.randomUUID(), title: "Area riset baru", caption: "Deskripsi area riset", icon: "FlaskConical" }] })}><Plus className="h-4 w-4" /> Tambah card</Button>
        </section>
        <SectionEditor key={`who-${version}`} sectionKey="who" value={content.who} onChange={(who) => setContent((previous) => ({ ...previous, who }))} upload={whoUpload} onUpload={setWhoUpload} />
        <SectionEditor key={`team-${version}`} sectionKey="team" value={content.team} onChange={(team) => setContent((previous) => ({ ...previous, team }))} upload={teamUpload} onUpload={setTeamUpload} />
        <div className="sticky bottom-3 z-10 flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-lg sm:flex-row sm:items-center sm:justify-between"><p className="text-xs text-gray-500">Perubahan berlaku untuk ketiga section setelah disimpan.</p><Button type="submit"><Save className="h-4 w-4" />{saving ? "Menyimpan…" : "Simpan perubahan"}</Button></div>
      </fieldset>
      {error && <p role="alert" className="mt-4 whitespace-pre-wrap rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">{error}</p>}
      {message && <p role="status" className="mt-4 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800">{message}</p>}
    </form>
  </div>;
}
