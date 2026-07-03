import { useState } from "react";
import { Button } from "./ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { useRouter } from "next/navigation";

async function submitTraining(title: string, location: string, regisStartDate: Date, regisDuration: number, description: string, benefits: string)
{
    try {
        const ENDPOINT_API_URL = `/api/admin/training`;
        const payload = { title, location, regisStartDate, regisDuration, description, benefits };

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


export default function CreateTrainingDialog() 
{
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState("");
  const [description, setDescription] = useState("");
  const [benefits, setBenefits] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const router = useRouter();
    e.preventDefault();
    submitTraining(title, location, new Date(date), Number(duration), description, benefits);
    router.push(`/admin/training`)
  };

  return (
    <Dialog>
        <DialogTrigger asChild>
          <Button>
            + Create Training
          </Button>
        </DialogTrigger>
        <DialogContent>
          <form onSubmit={handleSubmit}>
            <DialogHeader>
                <DialogTitle>New Training</DialogTitle>
                <DialogDescription className="mb-2">
                Create new training here. Click "Create" when you're
                done.
                </DialogDescription>
            </DialogHeader>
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
                    <Label htmlFor="date-input">Registration Start Date<span className="text-base-primary">*</span></Label>
                    <Input value={date} onChange={(e) => setDate(e.target.value)} id="date-input" type="date" required/>
                </div>
                <div className="flex flex-col gap-1">
                    <Label htmlFor="duration-input">Registration Duration (Days) <span className="text-base-primary">*</span></Label>
                    <Input value={duration} onChange={(e) => setDuration(e.target.value)} id="duration-input" type="number" placeholder="10" required/>
                </div>
                <div className="flex flex-col gap-1">
                    <Label htmlFor="description-input">Description</Label>
                    <Textarea value={description} onChange={(e) => setDescription(e.target.value)} id="description-input" placeholder="Program description..."/>
                </div>
                <div className="flex flex-col gap-1 mb-5">
                    <Label htmlFor="benefits-input">Benefits (pisahkan dengan tanda '~')</Label>
                    <Textarea value={benefits} onChange={(e) => setBenefits(e.target.value)} id="benefits-input" placeholder="Benefits1 ~ Benefits2 ~ ..."/>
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