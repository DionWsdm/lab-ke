import { isEmailRegistered } from "@/services/registration-availability.service";
import { NextRequest, NextResponse } from "next/server";
import { z, ZodError } from "zod";
import { registrationEmailSchema, DUPLICATE_REGISTRATION_MESSAGE } from "@/lib/registration-email";

export async function POST(req: NextRequest, { params }: { params: Promise<{ trainingId: string }> }) {
  try {
    const { trainingId } = await params;
    z.string().uuid().parse(trainingId);
    const { email } = z.object({ email: registrationEmailSchema }).parse(await req.json());
    const existing = await isEmailRegistered(trainingId, email);
    if (existing) return NextResponse.json({ error: DUPLICATE_REGISTRATION_MESSAGE }, { status: 409 });
    return NextResponse.json({ available: true });
  } catch (error) {
    if (error instanceof ZodError) return NextResponse.json({ error: "Email atau training tidak valid" }, { status: 422 });
    console.error(error);
    return NextResponse.json({ error: "Email belum dapat diperiksa. Silakan coba lagi." }, { status: 500 });
  }
}
