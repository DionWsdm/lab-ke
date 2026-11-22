"use client";
import { adminRequest, withAdminFeedback } from "@/lib/admin-request";
import { useState } from "react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { toast } from "sonner";
import { Research } from "@/app/generated/prisma/client";


export default function EditResearchDialog({ research }: { research: Research })
{
    const [date, setDate] = useState(research.date.toISOString() || "");
    const [title, setTitle] = useState(research.title || "");
    const [journal, setJournal] = useState(research.journal || "");
    const [doi, setDoi] = useState(research.doi || "");

    const submitResearch = async () => {
        try {
            const ENDPOINT_API_URL = `/api/admin/research/${research.id}`;
            const validDate = new Date(date);
            const payload = { title, date: validDate.toISOString(), journal, doi }

            const res = await adminRequest(ENDPOINT_API_URL, {
                method: 'PATCH ',
                body: JSON.stringify(payload),
                credentials: 'include',
            })

            return res;
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const toastId = toast.loading("Editing research...")
        try {
            await submitResearch();
            toast.success("Research edited successfully!",  { id: toastId })
            window.location.reload();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Permintaan gagal");
        }
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
            <Button className="bg-green-600">
                Edit
            </Button>
            </DialogTrigger>
            <DialogContent>
            <form onSubmit={withAdminFeedback(handleSubmit)}>
                <DialogHeader>
                    <DialogTitle>Edit Research</DialogTitle>
                    <DialogDescription className="mb-2">
                    Edit new Research here. Click &quot;Save&quot; when you&apos;re
                    done.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex flex-col gap-5">
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="title-input">Title <span className="text-base-primary">*</span></Label>
                        <Input value={title} onChange={(e) => setTitle(e.target.value)} id="title-input" type="text" placeholder="Research Title" required/>
                    </div>
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="date-input">Publication Date<span className="text-base-primary">*</span></Label>
                        <Input value={date} onChange={(e) => setDate(e.target.value)} id="date-input" type="date" required/>
                    </div>
                    <div className="relative flex flex-col gap-1">
                        <Label htmlFor="journal-input">Journal <span className="text-base-primary">*</span></Label>
                        <Input value={journal} onChange={(e) => setJournal(e.target.value)} id="journal-input" type="text" placeholder="Journal name" required/>
                    </div>
                    <div className="relative flex flex-col gap-1 mb-6">
                        <Label htmlFor="doi-input">DOI <span className="text-base-primary">*</span></Label>
                        <Input value={doi} onChange={(e) => setDoi(e.target.value)} id="doi-input" type="text" placeholder="DOI" required/>
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button type="submit">Save</Button>
                </DialogFooter>
            </form>
            </DialogContent>
        </Dialog>
    );
}