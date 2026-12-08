"use client";
import { adminRequest, withAdminFeedback } from "@/lib/admin-request";
import { fromWibDateTimeLocal, validateDateRange } from "@/lib/wib-date";
import { useState } from "react";
import { Button } from "../ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

async function submitProgram(trainingId: string, title: string, price: number, startDate: Date, endDate: Date, regisStartDate: Date, regisEndDate: Date, groupUrl: string)
{
    try {
        const ENDPOINT_API_URL = `/api/admin/training/${trainingId}/program`;
        const payload = { title, price, startDate, endDate, regisStartDate, regisEndDate, groupUrl };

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


export default function CreateProgramDialog({ trainingId, trainingTitle }: { trainingId: string, trainingTitle: string }) 
{
  const [regisStartDate, setRegisStartDate] = useState("");
    const [regisEndDate, setRegisEndDate] = useState("");
    const [dateError, setDateError] = useState("");
    const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [groupUrl, setGroupUrl] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
        const registrationError = validateDateRange(fromWibDateTimeLocal(regisStartDate), fromWibDateTimeLocal(regisEndDate));
        const eventError = validateDateRange(fromWibDateTimeLocal(startDate), fromWibDateTimeLocal(endDate));
        const rangeError = registrationError ? "Tanggal akhir registrasi harus setelah tanggal mulai registrasi." : eventError ? "Tanggal akhir event harus setelah tanggal mulai event." : null;
        setDateError(rangeError || "");
        if (rangeError) return;
    await submitProgram(trainingId, title, Number(price), fromWibDateTimeLocal(startDate), fromWibDateTimeLocal(endDate), fromWibDateTimeLocal(regisStartDate), fromWibDateTimeLocal(regisEndDate), groupUrl);
    window.location.reload();
  };

  return (
    <Dialog>
        <DialogTrigger asChild>
          <Button>
            + Create Program
          </Button>
        </DialogTrigger>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <form onSubmit={withAdminFeedback(handleSubmit)}>
            <DialogHeader>
                <DialogTitle>New Program - {trainingTitle}</DialogTitle>
                <DialogDescription className="mb-2">
                Create new program here. Click &quot;Create&quot; when you&apos;re
                done.
                </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-5">

                <div className="flex flex-col gap-1">
                    <Label htmlFor="title-input">Title <span className="text-base-primary">*</span></Label>
                    <Input value={title} onChange={(e) => setTitle(e.target.value)} id="title-input" type="text" placeholder="Electrical Training 2026" required/>
                </div>
                <div className="flex flex-col gap-1">
                    <Label htmlFor="price-input">Price <span className="text-base-primary">*</span></Label>
                    <Input value={price} onChange={(e) => setPrice(e.target.value)} id="price-input" type="number" placeholder="100000" required/>
                </div>
                <div className="flex flex-col gap-1">
                    <Label htmlFor="regisStartDate-input">Registration Start Date (WIB) *</Label>
                    <Input id="regisStartDate-input" type="datetime-local" required value={regisStartDate} onChange={e => setRegisStartDate(e.target.value)} />
                </div>
                <div className="flex flex-col gap-1">
                    <Label htmlFor="regisEndDate-input">Registration End Date (WIB) *</Label>
                    <Input id="regisEndDate-input" type="datetime-local" required min={regisStartDate} value={regisEndDate} onChange={e => setRegisEndDate(e.target.value)} />
                </div>
                    <div className="flex flex-col gap-1">
                    <Label htmlFor="startDate-input">Event Start Date (WIB)<span className="text-base-primary">*</span></Label>
                    <Input value={startDate} onChange={(e) => setStartDate(e.target.value)} id="startDate-input" type="datetime-local" required/>
                </div>
                <div className="flex flex-col gap-1">
                    <Label htmlFor="endDate-input">Event End Date (WIB)<span className="text-base-primary">*</span></Label>
                    <Input min={startDate} value={endDate} onChange={(e) => setEndDate(e.target.value)} id="endDate-input" type="datetime-local" required/>
                </div>
                <div className="flex flex-col gap-1 mb-6">
                    <Label htmlFor="groupUrl-input">Group URL <span className="text-base-primary">*</span></Label>
                    <Input value={groupUrl} onChange={(e) => setGroupUrl(e.target.value)} id="groupUrl-input" type="url" placeholder="https://whatsapp.com/..." required/>
                </div>
            </div>
            <p role="alert" className="my-3 text-sm text-red-700">{dateError}</p>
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