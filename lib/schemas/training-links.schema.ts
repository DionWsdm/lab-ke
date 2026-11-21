import { z } from "zod";

export const trainingLinksSchema = z.array(z.object({
  title: z.string().trim().min(1, "Judul tautan wajib diisi").max(200),
  url: z.string().trim().url("Tautan harus berupa URL valid").refine((url) => /^https?:\/\//i.test(url), "Gunakan tautan http atau https"),
})).max(50, "Maksimal 50 tautan");
export type TrainingLink = z.infer<typeof trainingLinksSchema>[number];
