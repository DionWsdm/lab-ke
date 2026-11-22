import { deleteFromCloud } from "@/lib/cloudinary";
import { updateArticleSchema } from "@/lib/schemas/article.schema";
import { deleteArticle, updateArticle } from "@/services/article.service";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";
import { NextRequest, NextResponse } from "next/server";
import { after } from "next/server";
import { ZodError } from "zod";


export const maxDuration = 120;

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> })
{
    try {
        const body = await req.json()
        const parsed = updateArticleSchema.parse(body);

        const { id } = await params;

        await updateArticle(id, parsed);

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
                return NextResponse.json({ error: "Article not found!" }, { status: 404 });

        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> })
{
    try {
        const { id } = await params;
    
        const article = await deleteArticle(id);
        
        after(async () => {
                try { await deleteFromCloud(article.imageUrl); } catch (error) { console.error("Article asset cleanup failed", error); }
            }
        )

        return new NextResponse(null, { status: 204 });
    
    } catch (error) {
        console.log(error);
    
        if (error instanceof PrismaClientKnownRequestError)
            if (error.code === "P2025")
                return NextResponse.json({ error: "Article not found" }, { status: 404 });
    
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}