import { createFunFactSchema } from "@/lib/schemas/funfact.schema";
import { createFunFact } from "@/services/funfact.service";
import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";

export async function POST(req: NextRequest)
{
    try {
        const body = await req.json();
        const parsed = createFunFactSchema.parse(body);
        
        const funfact = await createFunFact(parsed);
        
        return NextResponse.json(funfact, { status: 201 });
    } catch (error) {
        console.log(error);

        if (error instanceof ZodError)
            return NextResponse.json(
                { message: "Validation error", errors: error.flatten().fieldErrors },
                { status: 422 }
            );

        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}