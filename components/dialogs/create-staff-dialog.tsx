"use client";
import { adminRequest, withAdminFeedback } from "@/lib/admin-request";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import React, { useRef, useState } from "react";
import { FileText, Upload } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Division } from "@/interfaces/interface";

export default function CreateStaffDialog({ division } : { division: Division })
{
    const router = useRouter();

    const [image, setImage] = useState<File>();
    const [name, setName] = useState("");
    const [role, setRole] = useState("");
    const [linkedin, setLinkedin] = useState("");

    const [fileName, setFileName] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const submitStaff = async () => {
        try {
            const ENDPOINT_API_URL = `/api/admin/staff`;

            if (!image) {
                throw new Error("Gambar wajib diunggah.");
            }

            const formData = new FormData();
            formData.append("name", name);
            formData.append("image", image);
            formData.append("linkedin", linkedin);
            formData.append("divisionId", ""+division.id);
            formData.append("role", role);

            const res = await adminRequest(ENDPOINT_API_URL, {
                method: 'POST',
                body: formData,
                credentials: 'include',
            })

            return res;
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    const handleFileChange = (file: File | null) => {
        if (!file) return;
        const allowed = ["image/png", "image/jpeg"];
        if (!allowed.includes(file.type)) {
            alert("Only PNG, JPG files are allowed (max 2MB).");
            return;
        }
        if (file.size > 2 * 1024 * 1024) {
            alert("File size exceeds 2MB.");
            return;
        }
        setImage(file);
        setFileName(file.name);
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const id = toast.loading("Creating staff...")

        try {
            await submitStaff();
            toast.success("Staff created successfully!", { id });
            router.refresh();
            
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Permintaan gagal", { id })
        }
    }

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button className="w-50">
                    + Create {division.title} Staff
                </Button>
            </DialogTrigger>
            <DialogContent>
                <form onSubmit={withAdminFeedback(handleSubmit)}>
                    <DialogHeader>
                        <DialogTitle>New {division.title} Staff</DialogTitle>
                        <DialogDescription className="mb-2">
                            Create new {division.title} staff here. Click &quot;Create&quot; when you&apos;re
                            done.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-5">
                        <div className="flex flex-col gap-1">
                            <Label htmlFor="name-input">Name <span className="text-base-primary">*</span></Label>
                            <Input value={name} onChange={(e) => setName(e.target.value)} id="name-input" type="text" placeholder="Staff Name" required/>
                        </div>
                        {/* Drop zone */}
                        <div className="flex flex-col gap-1">
                            <Label htmlFor="image-input">Image <span className="text-base-primary">*</span></Label>
                            <div
                                onClick={() => fileInputRef.current?.click()}
                                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                                onDragLeave={() => setIsDragging(false)}
                                onDrop={(e) => {
                                    e.preventDefault();
                                    setIsDragging(false);
                                    handleFileChange(e.dataTransfer.files[0] ?? null);
                                }}
                                className={`border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors min-h-30 ${
                                    isDragging
                                        ? "border-[#C0392B] bg-red-50"
                                        : "border-gray-200 hover:border-gray-300 bg-gray-50"
                                }`}
                            >
                                {fileName ? (
                                    <>
                                        <FileText className="w-7 h-7 text-[#C0392B]" />
                                        <p className="text-xs text-gray-700 font-medium text-center break-all px-2">
                                            {fileName}
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <Upload className="w-7 h-7 text-[#C0392B]" />
                                        <p className="text-xs text-gray-500 text-center">
                                            Click to upload or drag and drop
                                            <br />
                                            <span className="text-gray-400">PNG, JPG or PDF (MAX. 5MB)</span>
                                        </p>
                                    </>
                                )}
                            </div>
                        </div>

                        <input
                            ref={fileInputRef}
                            type="file"
                            accept=".png,.jpg,.jpeg,.pdf"
                            className="hidden"
                            id="image-input"
                            onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
                            required
                        />

                        <div className="flex flex-col gap-1">
                            <Label htmlFor="role-input">Role <span className="text-base-primary">*</span></Label>
                            <Input value={role} onChange={(e) => setRole(e.target.value)} id="role-input" type="text" placeholder="Head Lecturer" required/>
                        </div>

                        <div className="flex flex-col gap-1">
                            <Label htmlFor="linkedin-input">LinkedIn Username <span className="text-base-primary">*</span></Label>
                            <Input value={linkedin} onChange={(e) => setLinkedin(e.target.value)} id="linkedin-input" type="text" placeholder="Head Lecturer" required/>
                        </div>
                    </div>
                    <DialogFooter className="mt-6">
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