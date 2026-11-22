import { deleteFromCloud } from "@/lib/cloudinary";
import { updateStaffSchema } from "@/lib/schemas/staff.schema";
import { deleteStaff, updateStaff } from "@/services/staff.service";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";
import { NextRequest, NextResponse } from "next/server";
import { after } from "next/server";
import { ZodError } from "zod";


export const maxDuration = 120;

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
                return NextResponse.json({ error: "Staff not found!" }, { status: 404 });

        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> })
{
    try {
        const { id } = await params;
        const staffId = Number(id);
    
        const staff = await deleteStaff(staffId);
        
        after(async () => {
                try { await deleteFromCloud(staff.imageUrl); } catch (error) { console.error("Staff asset cleanup failed", error); }
            }
        )

        return new NextResponse(null, { status: 204 });
    
    } catch (error) {
        console.log(error);
    
        if (error instanceof PrismaClientKnownRequestError)
            if (error.code === "P2025")
                return NextResponse.json({ error: "Staff not found" }, { status: 404 });
    
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}