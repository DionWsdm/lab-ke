import { NextRequest, NextResponse } from "next/server";
import { createPictureSchema } from "@/lib/schemas/gallery.schema";
import { ZodError } from "zod";
import { prisma } from "@/lib/prisma";
import { uploadToCloud } from "@/lib/cloudinary";

export async function GET()
{
    try {
        const pictures = await prisma.gallery.findMany();

        return NextResponse.json(pictures, { status: 200 });
    } catch (error) {
        console.log(error);

        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}


export async function POST(req: NextRequest)
{
    try {
         const formData = await req.formData();

        const galleryImageData = { 
            title: formData.get("title"), 
            image: formData.get("image"),
        }

        const parsed = createPictureSchema.parse(galleryImageData);

        const imageUrl = await uploadToCloud(parsed.image, "gallery");

        const picture = await prisma.gallery.create({
            data: {
                imageUrl,
                title: parsed.title
            }
        })
        
        return NextResponse.json(picture, { status: 201 });
    } catch (error) {
        console.log(error);

        if (error instanceof ZodError)
            return NextResponse.json(
                { message: "Validation error", errors: error.flatten().fieldErrors },
                { status: 422 }
            );
        
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}