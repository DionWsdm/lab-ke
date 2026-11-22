"use client";
import { adminRequest, withAdminFeedback } from "@/lib/admin-request";
import { useState } from "react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Division } from "@/interfaces/interface";
import { toast } from "sonner";
import { useRouter } from "next/navigation";


export default function EditDivisionDialog({ division } : { division: Division })
{
    const router = useRouter();

    const [title, setTitle] = useState(division.title || "");
    const [number, setNumber] = useState<number>(division.number);

    const submitDivision = async () => {
        try {
            const ENDPOINT_API_URL = `/api/admin/division/${division.id}`;
            const payload = { title, number }

            const res = await adminRequest(ENDPOINT_API_URL, {
                method: 'PATCH',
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
        const id = toast.loading("Editing division...")

        try {
            await submitDivision();
            toast.success("Division edited successfully!", { id });
            router.refresh();
            
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Permintaan gagal", { id })
        }
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
            <Button className=" bg-green-600">
                Edit
            </Button>
            </DialogTrigger>
            <DialogContent>
            <form onSubmit={withAdminFeedback(handleSubmit)}>
                <DialogHeader>
                    <DialogTitle>Edit Division</DialogTitle>
                    <DialogDescription className="mb-2">
                    Edit division here. Click &quot;Save&quot; when you&apos;re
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
                    <Button type="submit">Save</Button>
                </DialogFooter>
            </form>
            </DialogContent>
        </Dialog>
    );
}