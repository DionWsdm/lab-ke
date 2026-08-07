import Articles from "@/sections/public/our-works/articles";
import CreateArticleDialog from "@/components/dialogs/create-articles-dialog";

export default function Article()
{
    return (
        <div className="flex flex-col gap-5 w-screen lg:w-5xl xl:w-7xl min-h-screen mx-auto px-6 py-12">
            <p className="text-h4 lg:text-h3 font-bold">Manage Articles</p>
            <CreateArticleDialog />
            <Articles isAdmin/>
        </div>
    )
}