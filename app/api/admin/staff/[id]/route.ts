import { updateStaffSchema } from "@/lib/schemas/staff.schema";
import { updateStaff } from "@/services/staff.service";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";
import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";


export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> })
{
    try {
        const body = await req.json()
        const parsed = updateStaffSchema.parse(body);

        const { id } = await params;
        const staffId = Number(id);

        await updateStaff(staffId, parsed);

        return new NextResponse(null, { status: 204 });

    } catch (error) {
        console.log(error);

        if (error instanceof ZodError)
            return NextResponse.json(
                { message: "Validation error", errors: error.flatten().fieldErrors },
                { status: 422 }
            );

        if (error instanceof PrismaClientKnownRequestError)
            if (error.code === "P2025")
                return NextResponse.json({ error: "staff not found!" }, { status: 404 });

        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}