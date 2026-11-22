"use client";
import { adminRequest, withAdminFeedback } from "@/lib/admin-request";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";

async function deleteTraining(trainingId: string)
{
    try {
        const ENDPOINT_API_URL = `/api/admin/training/${trainingId}`;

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

export default function DeleteTrainingDialog({ trainingId, trainingTitle }: { trainingId: string, trainingTitle: string })
{
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        await deleteTraining(trainingId);
        router.refresh();
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button className="w-full bg-red-800 text-white hover:bg-red-900">
                    Delete
                </Button>
            </DialogTrigger>
            <DialogContent>
            <form onSubmit={withAdminFeedback(handleSubmit)}>
                <DialogHeader>
                    <DialogTitle>Delete Training - {trainingTitle}</DialogTitle>
                    <DialogDescription className="flex flex-col gap-1 mb-2">
                        Are you sure you want to delete {trainingTitle}?
                        <div className="flex flex-col gap-1 text-red-600">
                            <p>WARNING:</p>
                            <p>MENGHAPUS TRAINING INI AKAN MENGHAPUS SELURUH DATA PESERTA YANG MENGIKUTI TRAINING INI DAN AKSI TIDAK DAPAT DIBATALKAN SETELAHNYA!</p>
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
