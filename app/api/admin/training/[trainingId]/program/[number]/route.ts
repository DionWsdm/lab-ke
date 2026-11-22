import { validateDateRange } from "@/lib/wib-date";
import { after, NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";
import { updateModuleSchema } from "@/lib/schemas/module.schema";
import { ZodError } from "zod";
import { deleteManyFromCloud } from "@/lib/cloudinary";

export const maxDuration = 120;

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

    await prisma.$transaction(async (tx) => {
      await tx.$queryRaw`SELECT "number" FROM "Program" WHERE "trainingId" = ${trainingId}::uuid AND "number" = ${number} FOR UPDATE`;
      const program = await tx.program.findUniqueOrThrow({ where: { number_trainingId } });
      const dateError = validateDateRange(parsed.startDate ?? program.startDate, parsed.endDate ?? program.endDate);
      if (dateError) throw new ZodError([{ code: "custom", path: ["endDate"], message: dateError }]);
      await tx.program.update({ where: { number_trainingId }, data: parsed });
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

        after(async () => {
            try { await deleteManyFromCloud(program.registrations.flatMap((registration) => [registration.ktmUrl, registration.paymentProofUrl])); }
            catch (error) { console.error("Program asset cleanup failed", error); }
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