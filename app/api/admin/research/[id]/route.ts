import { updateResearchSchema } from "@/lib/schemas/research.schema";
import { deleteResearch, updateResearch } from "@/services/research.service";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";
import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";


export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> })
{
    try {
        const body = await req.json()
        const parsed = updateResearchSchema.parse(body);

        const { id } = await params;
        const researchId = Number(id);

        await updateResearch(researchId, parsed);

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
                return NextResponse.json({ error: "Research not found!" }, { status: 404 });

        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> })
{
    try {
        const { id } = await params;
        const researchId = Number(id);
    
        const research = await deleteResearch(researchId);

        return new NextResponse(null, { status: 204 });
    
    } catch (error) {
        console.log(error);
    
        if (error instanceof PrismaClientKnownRequestError)
            if (error.code === "P2025")
                return NextResponse.json({ error: "Research not found" }, { status: 404 });
    
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}