import { prisma } from "@/lib/prisma";
import { createRegistrationSchema } from "@/lib/schemas/registration.schema";
import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";
import { uploadToCloud } from "@/lib/cloudinary";
import { sendRegistReceived } from "@/lib/emailer";

export async function POST(req: NextRequest, { params }: { params: Promise<{ trainingId: string }> }) {
  try {
    const { trainingId } = await params;

    const formData = await req.formData();
    const registrationData = { 
        email: formData.get("email"), 
        phoneNumber: formData.get("phoneNumber"),
        university: formData.get("university"),
        faculty: formData.get("faculty"),
        major: formData.get("major"),
        ktm: formData.get("ktm") as File,
        paymentProof: formData.get("paymentProof") as File,
    }
    
    const input = { trainingId, ...registrationData }
    const parsed = createRegistrationSchema.parse(input);

    const ktmUrl = await uploadToCloud(registrationData.ktm, 'ktm');
    const paymentProofUrl = await uploadToCloud(registrationData.paymentProof, 'paymentProof');
    
    const email = parsed.email;

    const registration = await prisma.registration.create({
      data: {
        trainingId: parsed.trainingId,
        email,
        phoneNumber: parsed.phoneNumber,
        university: parsed.university,
        faculty: parsed.faculty,
        major: parsed.major,
        ktmUrl,
        paymentProofUrl
      },
      include: {
        training: true,
      }
    });

    await sendRegistReceived(email, registration.training.title);

    return NextResponse.json({ data: registration }, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { message: "Validation error", errors: error.flatten().fieldErrors },
        { status: 422 }
      );
    }

    console.error("[POST /api/training]", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}