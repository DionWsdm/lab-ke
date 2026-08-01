import { Article } from "@/interfaces/interface";
import { getDateString } from "@/utils/util";
import Image from "next/image";
import EditArticleDialog from "@/components/dialogs/edit-article-dialog";
import DeleteArticleDialog from "@/components/dialogs/delete-article-dialog";
import Back from "@/components/back";


export default function ArticleDetailComp({ article, isAdmin = false }: { article: Article, isAdmin?: boolean })
{
    const paragraphs = article.content.split("\n");

    return (
        <div className="flex flex-col gap-10 w-full">
            <div className="flex justify-between">
                <Back />
                {   
                    isAdmin ?
                    <div className="flex gap-1">
                        <EditArticleDialog article={article} />
                        <DeleteArticleDialog articleId={article.id} articleTitle={article.title}/>
                    </div> : <></>
                }
            </div>
            <div className="flex flex-col gap-5 w-full border-b">
                <div className="px-2 py-1 bg-base-primary">
                    <p className="text-white">{article.topic.toUpperCase()}</p>
                </div>
                <p className="text-h4 md:text-h3 xl:text-h2">{article.title}</p>
                <div className="flex gap-3 text-text-primary">
                    <p>Created by: Admin</p>
                    <p>{getDateString(article.createdAt)}</p>
                </div>
            </div>
            <Image src={article.imageUrl} alt={article.title} width={1000} height={1000} className="w-3xl object-cover m-auto"/>
            <div className="flex flex-col gap-5">
                {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
        </div>
    );
}