"use client";
import { adminRequest, withAdminFeedback } from "@/lib/admin-request";
import { useState } from "react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { FunFact } from "@/interfaces/interface";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function EditFunFactDialog({ funFact } : { funFact: FunFact })
{
    const router = useRouter();

    const [title, setTitle] = useState( funFact.title || "");
    const [desc, setDesc] = useState(funFact.desc || "");
    const [postUrl, setPostUrl] = useState( funFact.postUrl || "");

    const submitFunFact = async (title: string, desc: string, postUrl: string) => {
        try {
            const ENDPOINT_API_URL = `/api/admin/funfact/${funFact.id}`;
            const payload = { title, desc, postUrl }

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
        await submitFunFact(title, desc, postUrl);
        toast.success("Fun fact successfully edited");
        router.refresh();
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
                    <DialogTitle>Edit Fun Fact</DialogTitle>
                    <DialogDescription className="mb-2">
                    Edit fun fact here. Click &quot;Save&quot; when you&apos;re
                    done.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex flex-col gap-5">
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="title-input">Title <span className="text-base-primary">*</span></Label>
                        <Input value={title} onChange={(e) => setTitle(e.target.value)} id="title-input" type="text" placeholder="Fun fact title" required/>
                    </div>
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="groupUrl-input">Post URL<span className="text-base-primary">*</span></Label>
                        <Input value={postUrl} onChange={(e) => setPostUrl(e.target.value)} id="postUrl-input" type="url" placeholder="https://instagram.com/..." required/>
                    </div>
                    <div className="relative flex flex-col gap-1 mb-6">
                        <Label htmlFor="location-input">Description<span className="text-base-primary">*</span></Label>
                        <Textarea value={desc} onChange={(e) => setDesc(e.target.value)} id="desc-input" maxLength={300} placeholder="Main content of the fun fact" required/>
                        <p>{ desc ? desc.length : 0 }/300 characters</p>
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button type="submit">Edit</Button>
                </DialogFooter>
            </form>
            </DialogContent>
        </Dialog>
    );
}