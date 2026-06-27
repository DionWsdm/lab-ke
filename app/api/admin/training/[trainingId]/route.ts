import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ trainingId: string }> }
) {
  try {
    const { trainingId } = await params;
    
    const training = await prisma.training.findUnique({
      where: { id: trainingId },
      include: {
        regisration: {
          orderBy: { createdAt: "desc" },
          select: {
            email: true,
            phoneNumber: true,
            faculty: true,
            major: true,
            university: true,
            ktmUrl: true,
            paymentProofUrl: true,
            isVerified: true,
            createdAt: true,
          },
        },
      },
    });

    if (!training) {
      return NextResponse.json({ error: "Training not found" }, { status: 404 });
    }

    return NextResponse.json(training);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}