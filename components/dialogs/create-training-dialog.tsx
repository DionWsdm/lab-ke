"use client";
import { adminRequest, withAdminFeedback } from "@/lib/admin-request";
import { useState } from "react";
import { Button } from "../ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { DEFAULT_TRAINING_CONTACT } from "@/lib/training-contact";
import { Textarea } from "../ui/textarea";
import { TrainingLinksEditor } from "./training-links";
import type { TrainingLink } from "@/lib/schemas/training-links.schema";

async function submitTraining(title: string, location: string, description: string, benefits: string, links: TrainingLink[], contactPerson: string)
{
    try {
        const ENDPOINT_API_URL = `/api/admin/training`;
        const payload = { title, location, description, benefits, links, contactPerson };

        const res = await adminRequest(ENDPOINT_API_URL, {
            method: 'POST',
            body: JSON.stringify(payload),
            credentials: 'include',
        })

        if (!res.ok) {
            const result = await res.json();
            throw new Error(result.message || "Training gagal disimpan. Periksa judul dan tautan.");
        }
        return res;
    } catch (error) {
        console.error(error);
        throw error;
    }
}


export default function CreateTrainingDialog() 
{
    const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [benefits, setBenefits] = useState("");
    const [contactPerson, setContactPerson] = useState(DEFAULT_TRAINING_CONTACT);
    const [links, setLinks] = useState<TrainingLink[]>([]);
  
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
    await submitTraining(title, location, description, benefits, links, contactPerson);
    window.location.reload();
    } catch (error) { alert(error instanceof Error ? error.message : "Training gagal disimpan"); }
  };

  return (
    <Dialog>
        <DialogTrigger asChild>
          <Button>
            + Create Training
          </Button>
        </DialogTrigger>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <form onSubmit={withAdminFeedback(handleSubmit)}>
            <DialogHeader>
                <DialogTitle>New Training</DialogTitle>
                <DialogDescription className="mb-2">
                Create new training here. Click &quot;Create&quot; when you&apos;re
                done.
                </DialogDescription>
            </DialogHeader>
            <p className="mb-4 text-sm text-muted-foreground">Periode registrasi diatur pada masing-masing program. Rentang training dihitung otomatis dari seluruh program.</p>
            <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                    <Label htmlFor="title-input">Title <span className="text-base-primary">*</span></Label>
                    <Input value={title} onChange={(e) => setTitle(e.target.value)} id="title-input" type="text" placeholder="Electrical Training 2026" required/>
                </div>
                <div className="flex flex-col gap-1">
                    <Label htmlFor="location-input">Location <span className="text-base-primary">*</span></Label>
                    <Input value={location} onChange={(e) => setLocation(e.target.value)} id="location-input" type="text" placeholder="Surabaya" required/>
                </div>
                <div className="flex flex-col gap-1">
                    <Label htmlFor="description-input">Description</Label>
                    <Textarea value={description} onChange={(e) => setDescription(e.target.value)} id="description-input" placeholder="Program description..."/>
                </div>
                <div className="flex flex-col gap-1 mb-5">
                    <Label htmlFor="benefits-input">Benefits (pisahkan dengan tanda &apos;~&apos;)</Label>
                    <Textarea value={benefits} onChange={(e) => setBenefits(e.target.value)} id="benefits-input" placeholder="Benefits1 ~ Benefits2 ~ ..."/>
                </div>
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="contact-person-input">Contact Person</Label>
                        <Textarea id="contact-person-input" rows={4} maxLength={4000} value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} placeholder="Nama: nomor WhatsApp / email (satu kontak per baris)"/>
                    </div>
                    <TrainingLinksEditor value={links} onChange={setLinks}/>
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
