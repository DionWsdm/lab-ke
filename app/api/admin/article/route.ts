import { uploadToCloud } from "@/lib/cloudinary";
import { createArticleSchema } from "@/lib/schemas/article.schema";
import { createArticle } from "@/services/article.service";
import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";


export async function POST(req: NextRequest)
{
    try {
        const formData = await req.formData();
                
        const articleData = { 
            title: formData.get("title"),
            image: formData.get("image"),
            topic: formData.get("topic"),
            content: formData.get("content"),
        }

        const parsed = createArticleSchema.parse(articleData);
        
        const imageUrl = await uploadToCloud(parsed.image, "staffs")
        
        const data = {
            imageUrl: imageUrl,
            title: parsed.title,
            topic: parsed.topic,
            content: parsed.content,
        };

        const division = await createArticle(data);
        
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