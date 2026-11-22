"use client";
import { adminRequest, withAdminFeedback } from "@/lib/admin-request";
import { Button } from "../ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

async function deleteResearch(researchId: number)
{
    try {
        const ENDPOINT_API_URL = `/api/admin/research/${researchId}`;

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

export default function DeleteResearchDialog({ researchId, researchTitle } : { researchId: number, researchTitle: string })
{
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const id = toast.loading("Deleting research...");
        try {
            await deleteResearch(researchId);
            toast.success("Research deleted successfully!", { id });
            router.refresh()
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Permintaan gagal", { id })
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
                    <DialogTitle>Delete research - {researchTitle}</DialogTitle>
                    <DialogDescription className="flex flex-col gap-1 mb-2">
                        Are you sure you want to delete {researchTitle} from research?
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