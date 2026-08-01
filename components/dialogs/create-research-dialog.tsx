"use client";
import { useState } from "react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";


export default function CreateResearchDialog()
{
    const [title, setTitle] = useState("");
    const [journal, setJournal] = useState("");
    const [doi, setDoi] = useState("");

    const submitResearch = async () => {
        try {
            const ENDPOINT_API_URL = `/api/admin/research/`;
            const payload = { title, journal, doi }

            const res = await fetch(ENDPOINT_API_URL, {
                method: 'POST',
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
        await submitResearch();
        window.location.reload();
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
            <Button className="w-40">
                + Create Research
            </Button>
            </DialogTrigger>
            <DialogContent>
            <form onSubmit={handleSubmit}>
                <DialogHeader>
                    <DialogTitle>New Research</DialogTitle>
                    <DialogDescription className="mb-2">
                    Create new Research here. Click "Create" when you're
                    done.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex flex-col gap-5">
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="title-input">Title <span className="text-base-primary">*</span></Label>
                        <Input value={title} onChange={(e) => setTitle(e.target.value)} id="title-input" type="text" placeholder="Fun fact title" required/>
                    </div>
                    <div className="relative flex flex-col gap-1 mb-6">
                        <Label htmlFor="journal-input">Journal <span className="text-base-primary">*</span><span className="text-base-primary">*</span></Label>
                        <Input value={journal} onChange={(e) => setJournal(e.target.value)} id="journal-input" type="text" placeholder="Journal name" required/>
                    </div>
                    <div className="relative flex flex-col gap-1 mb-6">
                        <Label htmlFor="doi-input">DOI <span className="text-base-primary">*</span><span className="text-base-primary">*</span></Label>
                        <Input value={doi} onChange={(e) => setDoi(e.target.value)} id="doi-input" type="text" placeholder="DOI" required/>
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button type="submit">Create</Button>
                </DialogFooter>
            </form>
            </DialogContent>
        </Dialog>
    );
}