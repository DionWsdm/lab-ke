import { prisma } from "@/lib/prisma";


export async function getGalleryImages()
{
    return await prisma.gallery.findMany();
}

export async function getGalleryImagesById(id: number)
{
    return await prisma.gallery.findUnique({
        where: { id } 
    });
}