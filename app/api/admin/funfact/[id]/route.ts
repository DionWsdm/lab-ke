import { updateFunFactSchema } from "@/lib/schemas/funfact.schema";
import { deleteFunFact, updateFunFact } from "@/services/funfact.service";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";
import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";


export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> })
{
    try {
        const { id } = await params;
        const funfactId = Number(id);

        console.log("funfactid: "+funfactId);

        await deleteFunFact(funfactId);

        return new NextResponse(null, { status: 204 });

    } catch (error) {
        console.log(error);

        if (error instanceof PrismaClientKnownRequestError)
            if (error.code === "P2025")
                return NextResponse.json({ error: "Funfact not found" }, { status: 404 });

        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> })
{
    try { 
        const { id } = await params;
        const funfactId = Number(id);

        const body = await req.json();
        const parsed = updateFunFactSchema.parse(body);

        await updateFunFact(funfactId, parsed);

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
                return NextResponse.json({ error: "Funfact not found" }, { status: 404 });

        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}