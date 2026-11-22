import { reviewRegistration, ReviewConflictError, isReviewLockConflict } from "@/services/registration-review.service";
import { after } from "next/server";
import { deleteManyFromCloud } from "@/lib/cloudinary";
export const maxDuration = 90;
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { updateRegistrationSchema } from "@/lib/schemas/registration.schema";
import { ZodError } from "zod";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ trainingId: string }> }
) {
  try {
    const email = req.nextUrl.searchParams.get("email");

    if (!email)
      return NextResponse.json({ error: "Query param 'email' is required" }, { status: 400 });

    const { trainingId } = await params;

    const registration = await prisma.registration.findUnique({
      where: {
        email_trainingId: {
          email,
          trainingId: trainingId,
        },
      },
      include: {
        training: {
          select: {
            id: true,
            title: true,
            location: true,
          },
        },
      },
    });

    if (!registration) {
      return NextResponse.json({ error: "Registration not found" }, { status: 404 });
    }

    return NextResponse.json(registration);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ trainingId: string }> }
) {
  try {
    const { trainingId } = await params;
    const email = req.nextUrl.searchParams.get("email");

    if (!email)
      return NextResponse.json({ error: "Query param 'email' is required" }, { status: 400 });

    const body = await req.json();
    const parsed = updateRegistrationSchema.parse(body);
    const { status } = parsed;
    
    const updated = await reviewRegistration(trainingId, email, status);

    return NextResponse.json(updated);
  } catch (error) {
    console.error(error);
    if (error instanceof ReviewConflictError || isReviewLockConflict(error)) return NextResponse.json({ error: error instanceof ReviewConflictError ? error.message : "Pendaftaran sedang diproses admin lain. Silakan muat ulang." }, { status: 409 });

    if (error instanceof ZodError) {
      return NextResponse.json(
        { message: "Validation error", errors: error.flatten().fieldErrors },
        { status: 422 }
      );
    }

    if (error instanceof PrismaClientKnownRequestError)
      if (error.code === "P2025")
        return NextResponse.json({ error: "Registration not found! " }, { status: 404 })
        
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ trainingId: string }>}
) {
  try {
    const { trainingId } = await params;
    const email = req.nextUrl.searchParams.get("email");
    if (!email)
      return NextResponse.json({ error: "Query param 'email' is required" }, { status: 400 });

    const email_trainingId = { email, trainingId }

    const registration = await prisma.registration.delete({ where: { email_trainingId }, select: { ktmUrl: true, paymentProofUrl: true } });
    after(async () => {
      try { await deleteManyFromCloud([registration.ktmUrl, registration.paymentProofUrl]); }
      catch (error) { console.error("Registration asset cleanup failed", error); }
    });
    return new NextResponse(null, { status: 204 });

  } catch (error) {
    console.log(error);

    if (error instanceof PrismaClientKnownRequestError)
      if (error.code === "P2025")
        return NextResponse.json({ error: "Registration not found!" }, { status: 404 })

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
