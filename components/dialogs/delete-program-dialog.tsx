"use client";
import { adminRequest, withAdminFeedback } from "@/lib/admin-request";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

async function deleteProgram(trainingId: string, programNumber: number)
{
    try {
        const ENDPOINT_API_URL = `/api/admin/training/${trainingId}/program/${programNumber}`;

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

export default function DeleteProgramDialog({ trainingId, trainingTitle, programNumber, programTitle }: { trainingId: string, trainingTitle: string, programNumber: number, programTitle: string })
{
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        await deleteProgram(trainingId, programNumber);
        toast.success("Program deleted successfully!");
        router.refresh()
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button className="text-xs text-white bg-red-800 h-6 w-13 rounded-sm">
                    Delete
                </Button>
            </DialogTrigger>
            <DialogContent>
            <form onSubmit={withAdminFeedback(handleSubmit)}>
                <DialogHeader>
                    <DialogTitle>Delete Program - {trainingTitle}</DialogTitle>
                    <DialogDescription className="flex flex-col gap-1 mb-2">
                        Are you sure you want to delete program {programTitle} in {trainingTitle}?
                        <div className="flex flex-col gap-1 text-red-600">
                            <p>WARNING:</p>
                            <p>MENGHAPUS PROGRAM INI AKAN MENGHAPUS SELURUH DATA PESERTA YANG MENGIKUTI PROGRAM INI DAN AKSI TIDAK DAPAT DIBATALKAN SETELAHNYA!</p>
                        </div>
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