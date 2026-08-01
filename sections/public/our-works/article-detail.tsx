import { Article } from "@/interfaces/interface";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getDateString } from "@/utils/util";
import Image from "next/image";


export default function ArticleDetailComp({ article, isAdmin = false }: { article: Article, isAdmin?: boolean })
{
    return (
        <div className="flex flex-col gap-10 w-full">
            <div className="flex justify-between">
                <Link href="/our-works" className="flex gap-1 items-center text-base-primary border-b border-base-primary w-43">
                    <ArrowLeft className="size-4"/>
                    <p>Back to Our Works</p>
                </Link>
                {   
                    isAdmin ?
                    <div className="flex gap-1">
                        
                    </div> : <></>
                }
            </div>
            <div className="flex flex-col gap-5 w-full border-b">
                <div className="px-2 py-1 bg-base-primary">
                    <p className="text-white">{article.topic.toUpperCase()}</p>
                </div>
                <p className="text-h2">{article.title}</p>
                <div className="flex gap-3 text-text-primary">
                    <p>Created by: Admin</p>
                    <p>{getDateString(article.createdAt)}</p>
                </div>
            </div>
            <Image src={article.imageUrl} alt={article.title} width={1000} height={1000} className="w-3xl object-cover m-auto"/>
            <p>{article.content}</p>
        </div>
    );
}