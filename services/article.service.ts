import { prisma } from "@/lib/prisma";
import { CreateArticleInput, UpdateArticleInput } from "@/lib/schemas/article.schema";

interface CreateArticle {
    title: string,
    topic: string,
    imageUrl: string,
    content: string,
}

export async function getArticles()
{
    return await prisma.article.findMany({
        orderBy: {
            createdAt: "desc",
        },
    });
}

export async function getArticle(id: string) {
    return await prisma.article.findUnique({
        where: { id }
    });
}

export async function createArticle(division: CreateArticle)
{
    return await prisma.article.create({
        data: division
    });
}

export async function deleteArticle(id: string)
{
    return await prisma.article.delete({
        where: { id },
    });
}

export async function updateArticle(id: string, input: UpdateArticleInput)
{
    return await prisma.article.update({
        where: { id },
        data: input
    })
}