import { getArticles } from "@/services/article.service";
import PaginatedArticle from "./paginated-articles";

export default async function Articles({ isAdmin = false } : { isAdmin?: boolean })
{
    const articles = await getArticles();

    if (!articles.length)
        return (
            <div className="flex flex-col gap-12 w-full">
                { !isAdmin ? 
                    <div className="flex flex-col w-full">
                        <p className="text-3xl text-base-primary font-bold">Articles</p>
                        <p>Currently, there are no articles to show.</p>
                    </div> : <></>
                }
                <p>Currently, there are no articles to show.</p>
            </div>
        );

    return (
        <div className="flex flex-col gap-12 w-full">
            { !isAdmin ? 
                <div className="flex flex-col w-full">
                    <p className="text-3xl text-base-primary font-bold">Recent Articles</p>
                </div> : <></>
            }
            <PaginatedArticle isAdmin={isAdmin} articles={articles}/>    
        </div>
    );
}