"use client";
import { adminRequest, withAdminFeedback } from "@/lib/admin-request";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { toast } from "sonner";

async function deleteGallery(funFactId: number)
{
    try {
        const ENDPOINT_API_URL = `/api/admin/funfact/${funFactId}`;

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

export default function DeleteFunFactDialog({ funFactId, funFactTitle } : { funFactId: number, funFactTitle: string })
{
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        await deleteGallery(funFactId);
        toast.success("Fun fact deleted successfully!");
        router.refresh()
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
                    <DialogTitle>Delete Image Gallery - {funFactTitle}</DialogTitle>
                    <DialogDescription className="flex flex-col gap-1 mb-2">
                        Are you sure you want to delete image {funFactTitle} from gallery?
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