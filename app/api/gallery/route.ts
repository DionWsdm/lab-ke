import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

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