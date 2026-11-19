import { z } from "zod";
import { researchIconNames } from "@/lib/research-icons";

const title = z.string().trim().min(1, "Judul wajib diisi").max(200);
const imageUrl = z.string().max(2000).refine((value) => {
  if (value === "") return true;
  if (/^\/[a-zA-Z0-9_/-]+\.(jpg|jpeg|png|webp)$/i.test(value)) return true;
  try { const url = new URL(value); return url.protocol === "https:" && url.hostname === "res.cloudinary.com"; } catch { return false; }
}, "Gunakan gambar yang diunggah melalui halaman admin");
const section = z.object({ title, content: z.string().trim().min(1, "Konten wajib diisi").max(20000), imageUrl, imageAlt: z.string().trim().max(300) });

export const siteContentSchema = z.object({
  research: z.object({
    title,
    caption: z.string().trim().max(5000),
    cards: z.array(z.object({ id: z.string().min(1).max(100), title, caption: z.string().trim().min(1, "Caption card wajib diisi").max(5000), icon: z.enum(researchIconNames) })).max(50).refine((cards) => new Set(cards.map((card) => card.id)).size === cards.length, "ID card harus unik"),
  }),
  who: section,
  team: section,
});

export type SiteContentInput = z.infer<typeof siteContentSchema>;
