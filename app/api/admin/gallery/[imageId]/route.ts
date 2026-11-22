import { deleteFromCloud } from "@/lib/cloudinary";
import { prisma } from "@/lib/prisma";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";
import { after, NextRequest, NextResponse } from "next/server";


export const maxDuration = 120;

export async function DELETE(
    _req: NextRequest,
    { params }: { params: Promise<{ imageId: string }> }
) {
    try {
        const { imageId } = await params;
        const id = Number(imageId);

        const picture = await prisma.gallery.delete({
            where: { id }
        });

        after(async () => {
            try { await deleteFromCloud(picture.imageUrl); } catch (error) { console.error("Gallery asset cleanup failed", error); }
        });

        return new NextResponse(null, { status: 204 });
    } catch (error) {
        console.log(error);

        if (error instanceof PrismaClientKnownRequestError)
            if (error.code === "P2025")
                return NextResponse.json({ error: "Picutre not found" }, { status: 404 })

        return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
}