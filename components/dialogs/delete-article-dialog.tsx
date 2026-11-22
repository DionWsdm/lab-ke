"use client";
import { adminRequest, withAdminFeedback } from "@/lib/admin-request";
import { Button } from "../ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function DeleteArticleDialog({ articleId, articleTitle } : { articleId: string, articleTitle: string })
{
    const router = useRouter();

    async function deleteArticle()
    {
        try {
            const ENDPOINT_API_URL = `/api/admin/article/${articleId}`;

            const res = await adminRequest(ENDPOINT_API_URL, {
                method: 'DELETE',
                credentials: 'include',
            })

            return res;
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const id = toast.loading("Deleting article..."); 

        try {
            await deleteArticle();
            toast.success("Article deleted successfully!", { id });
            router.back();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Permintaan gagal", { id });
        }

    };

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="destructive">
                    Delete
                </Button>
            </DialogTrigger>
            <DialogContent>
            <form onSubmit={withAdminFeedback(handleSubmit)}>
                <DialogHeader>
                    <DialogTitle>Delete Article - {articleTitle}</DialogTitle>
                    <DialogDescription className="flex flex-col gap-1 mb-2">
                        Are you sure you want to delete {articleTitle} from article?
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button type="submit">Delete</Button>
                </DialogFooter>
            </form>
            </DialogContent>
        </Dialog>
    );
}