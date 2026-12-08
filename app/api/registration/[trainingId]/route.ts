import { isEmailRegistered } from "@/services/registration-availability.service";
import { isRegistrationOpen, REGISTRATION_CLOSED_MESSAGE } from "@/lib/registration-period";
import { ZodError } from "zod";
import { DUPLICATE_REGISTRATION_MESSAGE } from "@/lib/registration-email";
import { prisma } from "@/lib/prisma";
import { createRegistrationSchema } from "@/lib/schemas/registration.schema";
import { after, NextRequest, NextResponse } from "next/server";
import { uploadToCloud } from "@/lib/cloudinary";
import { notifyNewRegist, sendRegistReceived } from "@/lib/emailer";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ trainingId: string }> }
) {
  try {
    const { trainingId } = await params;
    const formData = await req.formData();

    const registrationData = { 
        email: formData.get("email"), 
        phoneNumber: formData.get("phoneNumber"),
        fullName: formData.get("fullName"),
        university: formData.get("university"),
        faculty: formData.get("faculty"),
        major: formData.get("major"),
        ktm: formData.get("ktm") as File,
        paymentProof: formData.get("paymentProof") as File,
        programNumber: formData.get("programNumber")
    }

    const input = { trainingId, ...registrationData }
    const parsed = createRegistrationSchema.parse(input);

    const existing = await isEmailRegistered(trainingId, parsed.email);
    if (existing) return NextResponse.json({ error: DUPLICATE_REGISTRATION_MESSAGE }, { status: 409 });
    const training = await prisma.training.findUniqueOrThrow({
      where: { id: trainingId },
      select: {
        id: true,
        title: true,
        contactPerson: true,
        registReceivedSubject: true,
        registReceivedBody: true,
      },
    });

    const program = await prisma.program.findUniqueOrThrow({
      where: {
        number_trainingId: {
          number: parsed.programNumber,
          trainingId,
        },
      },
    });

    if (!isRegistrationOpen(program.regisStartDate, program.regisEndDate)) return NextResponse.json({ error: REGISTRATION_CLOSED_MESSAGE }, { status: 403 });

    const [ktmUrl, paymentProofUrl] = await Promise.all([
      uploadToCloud(parsed.ktm, `registrations/${trainingId}/ktm`),
      uploadToCloud(parsed.paymentProof, `registrations/${trainingId}/payment`),
    ]);

    await prisma.$transaction(async (tx) => {
      await tx.$queryRaw`SELECT "id" FROM "Training" WHERE "id" = ${trainingId}::uuid FOR SHARE`;
      await tx.$queryRaw`SELECT "number" FROM "Program" WHERE "trainingId" = ${trainingId}::uuid AND "number" = ${parsed.programNumber} FOR SHARE`;
      const currentProgram = await tx.program.findUniqueOrThrow({ where: { number_trainingId: { trainingId, number: parsed.programNumber } } });
      if (!isRegistrationOpen(currentProgram.regisStartDate, currentProgram.regisEndDate)) throw new Error("REGISTRATION_CLOSED");
      await tx.registration.create({
        data: {
          trainingId,
          email: parsed.email,
          phoneNumber: parsed.phoneNumber,
          fullName: parsed.fullName,
          university: parsed.university,
          faculty: parsed.faculty,
          major: parsed.major,
          ktmUrl,
          paymentProofUrl,
          programNumber: parsed.programNumber,
          price: currentProgram.price
        },
      });
    });

    after(async () => {
      await sendRegistReceived(parsed.email, training.title, parsed.fullName, {
        contactPerson: training.contactPerson,
        subject: training.registReceivedSubject,
        body: training.registReceivedBody,
      }).catch(console.error);
      await notifyNewRegist(training.title, training.id, parsed.fullName, parsed.email).catch(console.error);
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error(error);
    if (error instanceof Error && error.message === "REGISTRATION_CLOSED") return NextResponse.json({ error: REGISTRATION_CLOSED_MESSAGE }, { status: 403 });
    if (error instanceof ZodError) return NextResponse.json({ error: "Data registrasi tidak valid", details: error.flatten().fieldErrors }, { status: 422 });

    if (error instanceof PrismaClientKnownRequestError)
    {
      if (error.code === "P2025")
        return NextResponse.json({ error: "Training or program not found!" }, { status: 404 });
      if (error.code === "P2002")
        return NextResponse.json({ error: DUPLICATE_REGISTRATION_MESSAGE }, { status: 409 });
    }


    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
