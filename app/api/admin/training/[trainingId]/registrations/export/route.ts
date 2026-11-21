import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { registrationsToCsv } from "@/lib/registration-csv";

export async function GET(_req: Request, { params }: { params: Promise<{ trainingId: string }> }) {
  const session = await getSession();
  if (!session.isLoggedIn) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { trainingId } = await params;
  if (!z.string().uuid().safeParse(trainingId).success) return NextResponse.json({ error: "ID training tidak valid" }, { status: 400 });
  try {
    const training = await prisma.training.findUnique({
      where: { id: trainingId },
      select: {
        regisration: {
          orderBy: [{ createdAt: "asc" }, { email: "asc" }],
          select: {
            fullName: true, createdAt: true, email: true, phoneNumber: true, university: true, faculty: true,
            ktmUrl: true, paymentProofUrl: true, price: true, isVerified: true, program: { select: { title: true } },
          },
        },
      },
    });
    if (!training) return NextResponse.json({ error: "Training tidak ditemukan" }, { status: 404 });
    return new NextResponse(registrationsToCsv(training.regisration), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="pendaftar-training-${trainingId}.csv"`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("[Export training registrations]", error);
    return NextResponse.json({ error: "Ekspor CSV gagal. Silakan coba lagi." }, { status: 500 });
  }
}
