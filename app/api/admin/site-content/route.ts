import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ZodError } from "zod";
import { getSession } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { uploadToCloud } from "@/lib/cloudinary";
import { siteContentSchema } from "@/lib/schemas/site-content.schema";
import { SITE_CONTENT_KEY } from "@/services/site-content.service";

export async function PUT(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session.isLoggedIn) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    const form = await req.formData();
    let body: unknown;
    try { body = JSON.parse(String(form.get("content"))); } catch { return NextResponse.json({ message: "Format konten tidak valid" }, { status: 422 }); }
    const parsed = siteContentSchema.parse(body);
    const uploads: { key: "who" | "team"; file: File }[] = [];
    for (const key of ["who", "team"] as const) {
      const file = form.get(`${key}Image`);
      if (file !== null) {
        if (!(file instanceof File) || file.size === 0 || file.size > 5 * 1024 * 1024 || !["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
          return NextResponse.json({ message: "Gambar harus berupa JPG, PNG, atau WebP dengan ukuran maksimal 5 MB" }, { status: 422 });
        }
        uploads.push({ key, file });
      }
    }
    for (const { key, file } of uploads) parsed[key].imageUrl = await uploadToCloud(file, "site-content");
    await prisma.siteContent.upsert({ where: { key: SITE_CONTENT_KEY }, create: { key: SITE_CONTENT_KEY, value: parsed }, update: { value: parsed } });
    revalidatePath("/");
    revalidatePath("/who-are-we");
    revalidatePath("/admin/content");
    return NextResponse.json({ data: parsed });
  } catch (error) {
    if (error instanceof ZodError) return NextResponse.json({ message: error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join("; ") }, { status: 422 });
    console.error("[PUT /api/admin/site-content]", error);
    return NextResponse.json({ message: "Konten gagal disimpan. Silakan coba lagi." }, { status: 500 });
  }
}
