import { isEmailRegistered } from "@/services/registration-availability.service";
import { prisma } from "@/lib/prisma";
import { isRegistrationOpen, REGISTRATION_CLOSED_MESSAGE } from "@/lib/registration-period";
import { NextRequest, NextResponse } from "next/server";
import { z, ZodError } from "zod";
import { registrationEmailSchema, DUPLICATE_REGISTRATION_MESSAGE } from "@/lib/registration-email";

export async function POST(req: NextRequest, { params }: { params: Promise<{ trainingId: string }> }) {
  try {
    const { trainingId } = await params;
    z.string().uuid().parse(trainingId);
    const { email } = z.object({ email: registrationEmailSchema }).parse(await req.json());
    const training = await prisma.training.findUnique({ where: { id: trainingId }, select: { regisStartDate: true, regisEndDate: true } });
    if (!training) return NextResponse.json({ error: "Training tidak ditemukan" }, { status: 404 });
    if (!isRegistrationOpen(training.regisStartDate, training.regisEndDate)) return NextResponse.json({ error: REGISTRATION_CLOSED_MESSAGE }, { status: 403 });
    const existing = await isEmailRegistered(trainingId, email);
    if (existing) return NextResponse.json({ error: DUPLICATE_REGISTRATION_MESSAGE }, { status: 409 });
    return NextResponse.json({ available: true });
  } catch (error) {
    if (error instanceof ZodError) return NextResponse.json({ error: "Email atau training tidak valid", details: error.flatten().fieldErrors }, { status: 422 });
    console.error(error);
    return NextResponse.json({ error: "Email belum dapat diperiksa. Silakan coba lagi." }, { status: 500 });
  }
}
