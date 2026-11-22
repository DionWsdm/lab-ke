"use client";
import { adminRequest, withAdminFeedback } from "@/lib/admin-request";
import { useState } from "react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";


export default function CreateDivisionDialog()
{
    const [title, setTitle] = useState("");
    const [number, setNumber] = useState<number>();

    const submitDivision = async () => {
        try {
            const ENDPOINT_API_URL = `/api/admin/division/`;
            const payload = { title, number }

            const res = await adminRequest(ENDPOINT_API_URL, {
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
        await submitDivision();
        window.location.reload();
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
            <Button className="w-40">
                + Create Division
            </Button>
            </DialogTrigger>
            <DialogContent>
            <form onSubmit={withAdminFeedback(handleSubmit)}>
                <DialogHeader>
                    <DialogTitle>New Division</DialogTitle>
                    <DialogDescription className="mb-2">
                    Create new division here. Click &quot;Create&quot; when you&apos;re
                    done.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex flex-col gap-5">
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="title-input">Title <span className="text-base-primary">*</span></Label>
                        <Input value={title} onChange={(e) => setTitle(e.target.value)} id="title-input" type="text" placeholder="Fun fact title" required/>
                    </div>
                    <div className="relative flex flex-col gap-1 mb-6">
                        <Label htmlFor="number-input">Priority Number (Menentukan Urutan Tampilan di Website)<span className="text-base-primary">*</span></Label>
                        <Input value={number} onChange={(e) => setNumber(Number(e.target.value))} id="number-input" type="number" placeholder="Fun fact number" required/>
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