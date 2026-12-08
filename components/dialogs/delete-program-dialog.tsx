"use client";
import { useState } from "react";
import { deleteAfterRegistrationBackup } from "@/lib/download-registrations";
import { withAdminFeedback } from "@/lib/admin-request";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function DeleteProgramDialog({ trainingId, trainingTitle, programNumber, programTitle }: { trainingId: string, trainingTitle: string, programNumber: number, programTitle: string })
{
    const router = useRouter();
    const [stage, setStage] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        try {
            await deleteAfterRegistrationBackup(trainingId, programNumber, setStage);
        } finally { setStage(""); }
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
            <DialogContent className="max-h-[90vh] overflow-y-auto">
            <form onSubmit={withAdminFeedback(handleSubmit)}>
                <DialogHeader>
                    <DialogTitle>Delete Program - {trainingTitle}</DialogTitle>
                    <DialogDescription asChild><div className="flex flex-col gap-1 mb-2">
                        Are you sure you want to delete program {programTitle} in {trainingTitle}?
                        <div className="flex flex-col gap-2 rounded-lg border border-red-300 bg-red-50 p-4 text-lg font-bold leading-relaxed text-red-700">
                            <p className="text-xl font-extrabold">WARNING:</p>
                            <p>MENGHAPUS PROGRAM INI AKAN MENGHAPUS SELURUH DATA PESERTA YANG MENGIKUTI PROGRAM INI DAN AKSI TIDAK DAPAT DIBATALKAN SETELAHNYA!</p>
                        </div>
                    </div></DialogDescription>
                    <p className="my-4 text-sm">CSV seluruh peserta program akan otomatis diunduh sebelum penghapusan. Jika ekspor gagal atau data peserta berubah, penghapusan dibatalkan. Pastikan browser mengizinkan unduhan dan simpan berkas CSV tersebut.</p>
                </DialogHeader>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" disabled={!!stage} variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button type="submit" disabled={!!stage}>{stage || "Download CSV & Delete"}</Button>
                </DialogFooter>
            </form>
            </DialogContent>
        </Dialog>
    );
}