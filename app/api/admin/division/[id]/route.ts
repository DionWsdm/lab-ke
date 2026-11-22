import { deleteManyFromCloud } from "@/lib/cloudinary";
import { updateDivisionSchema } from "@/lib/schemas/division.schema";
import { deleteDivision, updateDivision } from "@/services/division.service";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";
import { NextRequest, NextResponse } from "next/server";
import { after } from "next/server";
import { ZodError } from "zod";


export const maxDuration = 120;

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> })
{
    try {
        const body = await req.json()
        const parsed = updateDivisionSchema.parse(body);

        const { id } = await params;
        const divisionId = Number(id);

        await updateDivision(divisionId, parsed);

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

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> })
{
    try {
        const { id } = await params;
        const divisionId = Number(id);
    
        const division = await deleteDivision(divisionId);

        const imageUrls = division.staffs.map((staff) => staff.imageUrl);
        
        after(async () => {
                try { await deleteManyFromCloud(imageUrls); } catch (error) { console.error("Division asset cleanup failed", error); }
            }
        )

        return new NextResponse(null, { status: 204 });
    
    } catch (error) {
        console.log(error);
    
        if (error instanceof PrismaClientKnownRequestError)
            if (error.code === "P2025")
                return NextResponse.json({ error: "Funfact not found" }, { status: 404 });
    
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}