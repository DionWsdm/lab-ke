"use client";
import { adminRequest, withAdminFeedback } from "@/lib/admin-request";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import React, { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Textarea } from "../ui/textarea";
import { Article } from "@/interfaces/interface";

export default function EditArticleDialog({ article } : { article: Article })
{
    const router = useRouter();

    const [title, setTitle] = useState(article.title || "");
    const [topic, setTopic] = useState(article.topic || "");
    const [content, setContent] = useState(article.content || "");

    const submitArticle = async () => {
        try {
            const ENDPOINT_API_URL = `/api/admin/article/${article.id}`;
            const payload = { title, topic, content }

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
        const id = toast.loading("Editing staff...")

        try {
            await submitArticle();
            toast.success("Article edited successfully!", { id });
            router.refresh();
            
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Permintaan gagal", { id })
        }
    }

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
                        <DialogTitle>Edit Article - {article.title}</DialogTitle>
                        <DialogDescription className="mb-2">
                            Edit article here. Click &quot;Create&quot; when you&apos;re
                            done.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-5">
                        <div className="flex flex-col gap-1">
                            <Label htmlFor="title-input">Title <span className="text-base-primary">*</span></Label>
                            <Input value={title} onChange={(e) => setTitle(e.target.value)} id="title-input" type="text" placeholder="Article's title" required/>
                        </div>

                        <div className="flex flex-col gap-1">
                            <Label htmlFor="topic-input">Topic <span className="text-base-primary">*</span></Label>
                            <Input value={topic} onChange={(e) => setTopic(e.target.value)} id="topic-input" type="text" placeholder="Announcement" required/>
                        </div>

                        <div className="relative flex flex-col gap-1">
                            <Label htmlFor="content-input">Text</Label>
                            <Textarea value={content} onChange={(e) => setContent(e.target.value)} id="content-input" placeholder="Article's main text..." required/>
                        </div>
                    </div>

                    <DialogFooter className="mt-6">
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