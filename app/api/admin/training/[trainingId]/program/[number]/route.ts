import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";
import { updateModuleSchema } from "@/lib/schemas/module.schema";
import { ZodError } from "zod";
import { deleteFromCloud } from "@/lib/cloudinary";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ trainingId: string, number: string }> }
) {
  try {
    const body = await req.json();
    const parsed = updateModuleSchema.parse(body);

    const validParams = await params;

    const { trainingId } = validParams;
    const number = Number(validParams.number);

    const number_trainingId = { number, trainingId };

    const program = await prisma.program.findUniqueOrThrow({
        where: { number_trainingId }
    });

    const updatedProgram = await prisma.program.update({
        where: { number_trainingId },
        data: {
            title: parsed.title || program.title,
            price: parsed.price || program.price,
            startDate: parsed.startDate ? new Date(parsed.startDate) : program.startDate,
            endDate: parsed.endDate ? new Date(parsed.endDate) : program.endDate,
            groupUrl: parsed.groupUrl || program.groupUrl,
        }
    });

    return new NextResponse(null, { status: 204 })
  } catch (error) {
        console.log(error);

        if (error instanceof ZodError)
            return NextResponse.json(
                { message: "Validation error", errors: error.flatten().fieldErrors },
                { status: 422 }
            );

        if (error instanceof PrismaClientKnownRequestError)
            if (error.code === "P2025")
                return NextResponse.json({ error: "Program not found!" }, { status: 404 })

        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ trainingId: string, number: string }> }
) {
    try {
        const validParams = await params;

        const { trainingId } = validParams;
        const number = Number(validParams.number);

        const number_trainingId = { number, trainingId };

        const program = await prisma.program.delete({
            where: { number_trainingId },
            include: {
                registrations: {
                    select: {
                        ktmUrl: true,
                        paymentProofUrl: true,
                    }
                }
            }
        });

        program.registrations.forEach(async (registration) => {
            await deleteFromCloud(registration.ktmUrl);
            await deleteFromCloud(registration.paymentProofUrl);
        });

        return new NextResponse(null, { status: 204 })
    } catch (error) {
        console.log(error);

        if (error instanceof PrismaClientKnownRequestError)
            if (error.code === "P2025")
                return NextResponse.json({ error: "Program not found!" }, { status: 404 })

        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}