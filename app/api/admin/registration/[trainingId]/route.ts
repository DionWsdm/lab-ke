import { trainingLinksSchema } from "@/lib/schemas/training-links.schema";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendRegistVerified, sendRegistRejected } from "@/lib/emailer";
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
    
    const existing = await prisma.registration.findUniqueOrThrow({
      where: {
        email_trainingId: { email, trainingId },
      },
    });

    if (existing.isVerified !== "PENDING") {
      return NextResponse.json(
        { error: `Status sudah final. Pendaftar ini sudah berstatus '${existing.isVerified}' dan tidak bisa diubah lagi.` },
        { status: 409 }
      );
    }

    const updated = await prisma.registration.update({
      where: {
        email_trainingId: { email, trainingId },
      },
      data: { isVerified: status },
      include: {
        training: {
            select: {
                title: true,
                contactPerson: true,
                links: true,
                registVerifiedSubject: true,
                registVerifiedBody: true,
                registRejectedSubject: true,
                registRejectedBody: true,
            }
        },
        program: true,
      }
    });

    if (status === "VERIFIED")
        await sendRegistVerified(updated.email, updated.training.title, updated.fullName, updated.program, {
          contactPerson: updated.training.contactPerson,
          links: trainingLinksSchema.parse(updated.training.links),
          subject: updated.training.registVerifiedSubject,
          body: updated.training.registVerifiedBody,
        });
    else
        await sendRegistRejected(updated.email, updated.training.title, updated.fullName, {
          contactPerson: updated.training.contactPerson,
          links: trainingLinksSchema.parse(updated.training.links),
          subject: updated.training.registRejectedSubject,
          body: updated.training.registRejectedBody,
        });

    return NextResponse.json(updated);
  } catch (error) {
    console.error(error);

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

    await prisma.registration.findUniqueOrThrow({
      where: { email_trainingId }
    })

    await prisma.registration.delete({
      where: { email_trainingId }
    })

  } catch (error) {
    console.log(error);

    if (error instanceof PrismaClientKnownRequestError)
      if (error.code === "P2025")
        return NextResponse.json({ error: "Registration not found!" }, { status: 404 })

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
