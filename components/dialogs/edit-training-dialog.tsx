import { UpdateTrainingInput } from "@/lib/schemas/training.schema";
import { Button } from "../ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { toDateTimeLocal } from "@/utils/util";
import { useState } from "react";
import { DEFAULT_TRAINING_CONTACT } from "@/lib/training-contact";
import { Textarea } from "../ui/textarea";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { TrainingEmailTemplates, type TrainingEmailTemplatesValue } from "./training-email-templates";

async function editTraining(trainingId: string, title: string, location: string, regisStartDate: Date, regisEndDate: Date, description: string, benefits: string, emailTemplates: TrainingEmailTemplatesValue, contactPerson: string)
{
    try {
        const ENDPOINT_API_URL = `/api/admin/training/${trainingId}`;
        const payload = { title, location, regisStartDate, regisEndDate, description, benefits, ...emailTemplates, contactPerson };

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


export default function EditTrainingDialog({ trainingId, trainingTitle, trainingInput }: { trainingId: string, trainingTitle: string, trainingInput: UpdateTrainingInput })
{
    const router = useRouter();

    const [title, setTitle] = useState(trainingInput.title || "");
    const [location, setLocation] = useState(trainingInput.location || "");
    const [regisStartDate, setRegisStartDate] = useState(toDateTimeLocal(trainingInput.regisStartDate!));
    const [regisEndDate, setRegisEndDate] = useState(toDateTimeLocal(trainingInput.regisEndDate!));
    const [description, setDescription] = useState(trainingInput.description || "");
    const [benefits, setBenefits] = useState(trainingInput.benefits || "");
    const [contactPerson, setContactPerson] = useState(trainingInput.contactPerson ?? DEFAULT_TRAINING_CONTACT);
    const [emailTemplates, setEmailTemplates] = useState<TrainingEmailTemplatesValue>({
        registReceivedSubject: trainingInput.registReceivedSubject || "",
        registReceivedBody: trainingInput.registReceivedBody || "",
        registVerifiedSubject: trainingInput.registVerifiedSubject || "",
        registVerifiedBody: trainingInput.registVerifiedBody || "",
        registRejectedSubject: trainingInput.registRejectedSubject || "",
        registRejectedBody: trainingInput.registRejectedBody || "",
    });

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        await editTraining(trainingId, title, location, new Date(regisStartDate), new Date(regisEndDate), description, benefits, emailTemplates, contactPerson);
        toast.success("Training successfully updated!")
        router.refresh();
    }

    return (
        <Dialog>
            <DialogTrigger asChild>
            <Button className="bg-green-600 relative z-3">
                Edit
            </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] overflow-y-auto">
            <form onSubmit={handleSubmit}>
                <DialogHeader>
                    <DialogTitle>Edit Training - {trainingTitle}</DialogTitle>
                    <DialogDescription className="mb-2">
                    Edit training here. Click "Save" when you're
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
                        <Label htmlFor="regisStartDate-input">Registration Start Date (WIB)<span className="text-base-primary">*</span></Label>
                        <Input value={regisStartDate} onChange={(e) => setRegisStartDate(e.target.value)} id="regisStartDate-input" type="datetime-local" required/>
                    </div>
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="regisEndDate-input">Registration End Date (WIB)<span className="text-base-primary">*</span></Label>
                        <Input value={regisEndDate} onChange={(e) => setRegisEndDate(e.target.value)} id="regisEndDate-input" type="datetime-local" required/>
                    </div>
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="description-input">Description</Label>
                        <Textarea value={description} onChange={(e) => setDescription(e.target.value)} id="description-input" placeholder="Program description..."/>
                    </div>
                    <div className="flex flex-col gap-1 mb-5">
                        <Label htmlFor="benefits-input">Benefits (pisahkan dengan tanda '~')</Label>
                        <Textarea value={benefits} onChange={(e) => setBenefits(e.target.value)} id="benefits-input" placeholder="Benefits1 ~ Benefits2 ~ ..."/>
                    </div>
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="contact-person-input">Contact Person</Label>
                        <Textarea id="contact-person-input" rows={4} maxLength={4000} value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} placeholder="Nama: nomor WhatsApp / email (satu kontak per baris)"/>
                    </div>
                    <TrainingEmailTemplates value={emailTemplates} onChange={setEmailTemplates}/>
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
