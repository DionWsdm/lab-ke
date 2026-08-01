import ArticleDetailComp from "@/sections/public/our-works/article-detail";
import { getArticle } from "@/services/article.service"

export default async function ArticleDetail({ params }: { params: Promise<{ id: string }> })
{
    const { id } = await params;

    const article = await getArticle(id);

    if (!article)
        return (
            <div className="flex flex-col gap-20 w-2xs md:w-3xl lg:w-5xl xl:w-7xl mt-10">
                <p>Article not found!</p>
            </div>
        );

    return (
        <div className="flex flex-col items-center gap-5 w-xs md:w-3xl lg:w-5xl xl:w-7xl min-h-screen mx-auto px-6 py-12">
            <ArticleDetailComp article={article} isAdmin />
        </div>
    );
}