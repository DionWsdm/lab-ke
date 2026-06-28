import { prisma } from "@/lib/prisma";
import { createRegistrationSchema } from "@/lib/schemas/registration.schema";
import { after, NextRequest, NextResponse } from "next/server";
import { uploadToCloud } from "@/lib/cloudinary";
import { notifyNewRegist, sendRegistReceived } from "@/lib/emailer";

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

    // Validasi training ada
    const training = await prisma.training.findUnique({
      where: { id: trainingId },
    });
    if (!training) {
      return NextResponse.json({ error: "Training not found" }, { status: 404 });
    }

    const program = await prisma.program.findUnique({
      where: {
        number_trainingId: {
          number: parsed.programNumber,
          trainingId,
        },
      },
    });
    if (!program) {
      return NextResponse.json({ error: "Program not found" }, { status: 404 });
    }

    // Upload file
    const [ktmUrl, paymentProofUrl] = await Promise.all([
      uploadToCloud(parsed.ktm, `registrations/${trainingId}/ktm`),
      uploadToCloud(parsed.paymentProof, `registrations/${trainingId}/payment`),
    ]);

    // Simpan ke DB dalam satu transaksi
    await prisma.$transaction([
      prisma.registration.create({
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
          programNumber: parsed.programNumber
        },
      }),
    ]);

    after(async () => {
      await sendRegistReceived(parsed.email, training.title, parsed.fullName).catch(console.error);
      await notifyNewRegist(training.title, training.id, parsed.fullName, parsed.email).catch(console.error);
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}