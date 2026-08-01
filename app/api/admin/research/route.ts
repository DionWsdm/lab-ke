import { createResearchSchema } from "@/lib/schemas/research.schema";
import { createResearch } from "@/services/research.service";
import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";


export async function POST(req: NextRequest)
{
    try {
        const body = await req.json();
        const parsed = createResearchSchema.parse(body);

        const research = await createResearch(parsed);
        
        return NextResponse.json(research, { status: 201 });
        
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