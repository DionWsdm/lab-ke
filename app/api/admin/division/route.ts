import { createDivisionSchema } from "@/lib/schemas/division.schema";
import { createDivision } from "@/services/division.service";
import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";


export async function POST(req: NextRequest)
{
    try {
        const body = await req.json();
        const parsed = createDivisionSchema.parse(body);

        const division = await createDivision(parsed)
        
        return NextResponse.json(division, { status: 201 });
        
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