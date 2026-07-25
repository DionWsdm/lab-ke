import { uploadToCloud } from "@/lib/cloudinary";
import { createStaffSchema } from "@/lib/schemas/staff.schema";
import { createStaff } from "@/services/staff.service";
import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";


export async function POST(req: NextRequest)
{
    try {
        const formData = await req.formData();
        
        const staffData = { 
            name: formData.get("name"),
            image: formData.get("image"),
            role: formData.get("role"),
            linkedin: formData.get("linkedin"),
            divisionNumber: formData.get("divisionNumber"),
        }
        
        const parsed = createStaffSchema.parse(staffData);

        const imageUrl = await uploadToCloud(parsed.image, "staffs")

        const data = {
            imageUrl: imageUrl,
            name: parsed.name,
            role: parsed.role,
            linkedin: parsed.linkedin,
            divisionNumber: parsed.divisionNumber
        };

        const staff = await createStaff(data);
        
        return NextResponse.json(staff, { status: 201 });
        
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