import { registrationBackupSnapshot, registrationExportSelect } from "@/lib/registration-backup";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { registrationsToCsv } from "@/lib/registration-csv";

export async function GET(req: Request, { params }: { params: Promise<{ trainingId: string }> }) {
  const session = await getSession();
  if (!session.isLoggedIn) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { trainingId } = await params;
  if (!z.string().uuid().safeParse(trainingId).success) return NextResponse.json({ error: "ID training tidak valid" }, { status: 400 });
  const rawProgramNumber = new URL(req.url).searchParams.get("programNumber");
  const programNumber = rawProgramNumber === null ? undefined : Number(rawProgramNumber);
  if (programNumber !== undefined && (!Number.isSafeInteger(programNumber) || programNumber < 1)) return NextResponse.json({ error: "Nomor program tidak valid" }, { status: 400 });
  try {
    if (programNumber !== undefined) {
      const program = await prisma.program.findUnique({ where: { number_trainingId: { trainingId, number: programNumber } }, select: { number: true } });
      if (!program) return NextResponse.json({ error: "Program tidak ditemukan" }, { status: 404 });
    }
    const training = await prisma.training.findUnique({
      where: { id: trainingId },
      select: {
        regisration: {
          where: programNumber === undefined ? {} : { programNumber },
          orderBy: [{ createdAt: "asc" }, { email: "asc" }],
          select: registrationExportSelect,
        },
      },
    });
    if (!training) return NextResponse.json({ error: "Training tidak ditemukan" }, { status: 404 });
    return new NextResponse(registrationsToCsv(training.regisration), {
      headers: {
        "X-Registration-Backup": registrationBackupSnapshot(trainingId, programNumber, training.regisration),
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="pendaftar-training-${trainingId}${programNumber === undefined ? "" : `-program-${programNumber}`}.csv"`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("[Export training registrations]", error);
    return NextResponse.json({ error: "Ekspor CSV gagal. Silakan coba lagi." }, { status: 500 });
  }
}
