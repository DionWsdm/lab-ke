"use client";
import type { Article } from "@/interfaces/interface";
import { Card } from "@/components/ui/card";
import { useState } from "react";
import PaginationComp from "@/components/pagination";
import Image from "next/image";
import { ArrowRight, Calendar } from "lucide-react";
import { getDateString, toDateTimeLocal } from "@/utils/util";
import Link from "next/link";

function CurrentArticle({ article, isAdmin }: { article: Article, isAdmin: boolean })
{
    const { id, title, topic, imageUrl, content, createdAt } = article;

    return (
        <Card className="flex flex-col lg:flex-row gap-0 p-0 w-xs lg:w-full h-110 lg:h-90 rounded-none">
            <Image src={imageUrl} alt={title} width={1000} height={1000} className="w-full lg:w-110 h-full object-cover rounded-none" />
            <div className="flex flex-col items-center py-3 lg:py-7 w-full lg:w-110 h-full">
                <div className="flex flex-col gap-2 w-2xs lg:w-95 h-full">
                    <div className="px-2 py-1 bg-base-primary">
                        <p className="text-white text-b5 lg:text-b4">{topic.toUpperCase()}</p>
                    </div>
                    <p className="text-h5 lg:text-h4">{title}</p>
                    <p className="text-b5 lg:text-b4">{content.slice(0, 200)}...</p>
                </div>
                <div className="flex justify-between w-2xs lg:w-95 text-b5 lg:text-b4 max-w-full">
                    <div className="flex gap-1 items-center">
                        <Calendar className="size-4"/>
                        <p>{getDateString(createdAt)}</p>
                    </div>
                    <Link href={ isAdmin ? `/admin/article/${id}` : `/our-works/article/${id}` } className="flex flex-row items-center gap-1 text-base-primary border-b border-base-primary">
                        <p>Read More</p>
                        <ArrowRight className="size-4"/>
                    </Link>
                </div>
            </div>
        </Card>
    );
}

function Article({ article, isAdmin }: { article: Article, isAdmin: boolean })
{
    const { id, title, topic, imageUrl, content, createdAt } = article;

    return (
        <Card className="flex flex-col lg:flex-row gap-3 lg:gap-5 w-xs lg:w-110 h-75 rounded-none">
            <div className="flex flex-col items-center justify-between lg:py-7 w-full lg:w-110 h-full">
                <div className="flex flex-col gap-2 w-2xs lg:w-95">
                    <div className="px-2 py-1 bg-base-primary">
                        <p className="text-white text-b5 lg:text-b4">{topic.toUpperCase()}</p>
                    </div>
                    <p className="text-h5 lg:text-h4">{title}</p>
                    <p className="text-b5 lg:text-b4">{content.slice(0, 200)}...</p>
                </div>
                <div className="flex justify-between w-2xs lg:w-95 text-b5 lg:text-b4">
                    <div className="flex items-center gap-1">
                        <Calendar className="size-4"/>
                        <p>{toDateTimeLocal(createdAt)}</p>
                    </div>
                    <Link href={ isAdmin ? `/admin/article/${id}` : `/our-works/article/${id}` } className="flex flex-row items-center gap-1 text-base-primary border-b border-base-primary">
                        <p>Read More</p>
                        <ArrowRight className="size-4"/>
                    </Link>
                </div>
            </div>
        </Card>
    );
}

function FirstPage({ isAdmin, articles } : { isAdmin: boolean, articles: Article[]})
{
    return (
        <div className="w-full">
            <div className="flex flex-col items-center gap-5 w-full xl:w-4xl">
                <CurrentArticle isAdmin={isAdmin} article={articles[0]}/>
                <div className="flex flex-col lg:flex-row gap-5">
                    {articles.slice(1, 3).map((article, index) => <Article isAdmin={isAdmin} article={article} key={index}/>)}
                </div>
            </div>
        </div>
    );
}

function NonFirstPage({ isAdmin, articles } : { isAdmin: boolean, articles: Article[]})
{
    return (
        <div className="flex flex-row items-center gap-5 w-full">
            {articles.map((article, index) => <Article isAdmin={isAdmin} article={article} key={index}/>)}
        </div>
    );
}

export default function PaginatedArticle({ isAdmin, articles } : { isAdmin: boolean, articles: Article[] })
{
    console.log(articles)
    const [page, setPage] = useState(1)
    const ArticleContent = page === 1 ? <FirstPage articles={articles.slice(0, 3)} isAdmin={isAdmin} /> : <NonFirstPage articles={articles.slice(page*3-2, page*3+1)} isAdmin={isAdmin} />
    
    return (
        <div className="flex flex-col gap-5 lg:gap-10 w-full">
            {ArticleContent}
            <PaginationComp totalItems={articles.length} itemPerPage={4} currentPage={page} setPage={setPage}/>
        </div>
    );
}