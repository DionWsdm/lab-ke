"use client"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { useState } from "react";
import { UpdateModuleInput } from "@/lib/schemas/module.schema";
import { useRouter } from "next/navigation";

function toDateTimeLocal(date: string | Date) {
    const validDate = new Date(date);
    validDate.setHours(validDate.getHours() + 7);
    return validDate.toISOString().slice(0, 16);
}

async function editProgram(trainingId: string, programNumber: number, title: string, price: number, startDate: Date, endDate: Date, groupUrl: string)
{
    try {
        const ENDPOINT_API_URL = `/api/admin/training/${trainingId}/program/${programNumber}`;
        const payload = { title, price, location, startDate, endDate, groupUrl };

        const res = await fetch(ENDPOINT_API_URL, {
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

export default function EditProgramDialog( { trainingId, trainingTitle, programNumber, module } : { trainingId: string, trainingTitle: string, programNumber: number, module: UpdateModuleInput }) 
{
    const [title, setTitle] = useState(module.title || "");
    const [price, setPrice] = useState(""+module.price);
    const [startDate, setStartDate] = useState(toDateTimeLocal(module.startDate!));
    const [endDate, setEndDate] = useState(toDateTimeLocal(module.endDate!));
    const [groupUrl, setGroupUrl] = useState(module.groupUrl || "");
    
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        const router = useRouter();
        e.preventDefault();
        await editProgram(trainingId, programNumber, title, Number(price), new Date(startDate), new Date(endDate), groupUrl);
        router.push(`/admin/training/${trainingId}`);
    };
      
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button className="text-xs text-white bg-green-600 h-6 w-10 rounded-sm">
                    Edit
                </Button>
            </DialogTrigger>
            <DialogContent>
            <form onSubmit={handleSubmit}>
                <DialogHeader>
                    <DialogTitle>Edit Program - {trainingTitle}</DialogTitle>
                    <DialogDescription className="mb-2">
                        Edit program here. Click "Save" when you're
                        done.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex flex-col gap-5">
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="title-input">Title <span className="text-base-primary">*</span></Label>
                        <Input value={title} onChange={(e) => setTitle(e.target.value)} id="title-input" type="text" placeholder="Electrical Training 2026" required/>
                    </div>
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="location-input">Price <span className="text-base-primary">*</span></Label>
                        <Input value={price} onChange={(e) => setPrice(e.target.value)} id="price-input" type="number" placeholder="100000" required/>
                    </div>
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="startDate-input">Start Date (WIB)<span className="text-base-primary">*</span></Label>
                        <Input value={startDate} onChange={(e) => setStartDate(e.target.value)} id="startDate-input" type="datetime-local" required/>
                    </div>
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="endDate-input">End Date (WIB)<span className="text-base-primary">*</span></Label>
                        <Input value={endDate} onChange={(e) => setEndDate(e.target.value)} id="endDate-input" type="datetime-local" required/>
                    </div>
                    <div className="flex flex-col gap-1 mb-6">
                        <Label htmlFor="groupUrl-input">Group URL <span className="text-base-primary">*</span></Label>
                        <Input value={groupUrl} onChange={(e) => setGroupUrl(e.target.value)} id="groupUrl-input" type="url" placeholder="https://whatsapp.com/..." required/>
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