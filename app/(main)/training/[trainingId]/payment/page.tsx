"use client";
import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    FlaskConical, Building2, Copy, Upload, FileText, Info, Send, ChevronLeft,
} from "lucide-react";
import { useRegistrationStore } from "@/stores/registrationStore";
import { useRouter } from "next/navigation";
import { submitRegistration } from "./payment.api";
import { currencyFormatter } from "@/utils/util";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import Image from "next/image";

function getDateString(date: string | Date): string {
    const iso = typeof date === "string" ? date : date.toISOString();
    const [datePart, timePart] = iso.split("T");
    const [year, month, day] = datePart.split("-");
    const [hour, minute] = timePart.replace("Z", "").split(":");
    const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    return `${day} ${months[Number(month) - 1]} ${year}, ${hour}.${minute}`;
}

export default function PaymentVerificationPage() {
    const router = useRouter();
    const {
        fullName, training, selectedProgram, setSelectedProgram,
        ktm, paymentProof, setPaymentProof,
        email, phoneNumber, university, faculty, major,
    } = useRegistrationStore();

    const programs = training.programs ?? [];

    const [fileName, setFileName] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [copied, setCopied] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (!training.title) router.replace("/training");
    }, [training.title, router]);

    if (!training.title) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (!ktm || !paymentProof) {
                alert("KTM and payment proof are required.");
                return;
            }
            if (selectedProgram.number === 0) {
                alert("Please select a program.");
                return;
            }

            const formData = new FormData();
            formData.append("email", email);
            formData.append("phoneNumber", phoneNumber);
            formData.append("fullName", fullName);
            formData.append("university", university);
            formData.append("faculty", faculty);
            formData.append("major", major);
            formData.append("ktm", ktm);
            formData.append("paymentProof", paymentProof);
            formData.append("programNumber", String(selectedProgram.number));

            submitRegistration(training.id, formData).catch((error) => {
                console.error("Background submission failed:", error);
            });

            router.push(`/training/${training.id}/registered`);
        } catch (error) {
            console.log(error);
        }
    };

    const handleFileChange = (file: File | null) => {
        if (!file) return;
        const allowed = ["image/png", "image/jpeg", "application/pdf"];
        if (!allowed.includes(file.type)) {
            alert("Only PNG, JPG, or PDF files are allowed (max 2MB).");
            return;
        }
        if (file.size > 2 * 1024 * 1024) {
            alert("File size exceeds 2MB.");
            return;
        }
        setPaymentProof(file);
        setFileName(file.name);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText("123-456-7890");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="min-h-screen bg-[#FAF7F4]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">

                {/* Back button */}
                <button
                    onClick={() => router.back()}
                    className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-600 transition-colors mb-6"
                >
                    <ChevronLeft className="w-4 h-4" />
                    Kembali
                </button>

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-2">
                        Payment & Verification
                    </h1>
                    <p className="text-sm sm:text-base text-gray-500 max-w-lg">
                        Complete your registration for <span className="font-medium text-gray-700">{training.title}</span>. Please follow the instructions below to finalize your training session seat.
                    </p>
                </div>

                {/* Layout: mobile = stack, desktop = 3-col grid */}
                <div className="flex flex-col lg:grid lg:grid-cols-3 gap-6">

                    {/* ── Training Summary ── */}
                    <div className="lg:col-span-2 flex flex-col gap-6">
                        <Card className="border border-amber-200 bg-white shadow-sm">
                            <CardHeader className="pb-3">
                                <CardTitle className="flex items-center justify-between text-[#C0392B]">
                                    <span className="text-base sm:text-lg">Training Summary</span>
                                    <FlaskConical className="w-5 h-5" />
                                </CardTitle>
                                <p className="text-sm text-gray-400">Select a Program</p>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <RadioGroup
                                    value={String(selectedProgram.number)}
                                    onValueChange={(value) => {
                                        const found = programs.find((p) => p.number === Number(value));
                                        if (found) setSelectedProgram(found);
                                    }}
                                    className="flex flex-col gap-4 py-3 border-b border-gray-100"
                                >
                                    {programs.map((program) => (
                                        <div key={program.number} className="flex items-start sm:items-center justify-between gap-3">
                                            <div className="flex items-start sm:items-center gap-3 flex-1 min-w-0">
                                                <RadioGroupItem
                                                    value={String(program.number)}
                                                    id={`program-${program.number}`}
                                                    className="mt-0.5 sm:mt-0 shrink-0"
                                                />
                                                <label htmlFor={`program-${program.number}`} className="flex flex-col cursor-pointer min-w-0">
                                                    <span className="text-sm font-bold text-gray-700 leading-snug">
                                                        {program.title}
                                                    </span>
                                                    <span className="text-xs text-base-primary mt-0.5">
                                                        {getDateString(program.startDate)} – {getDateString(program.endDate)}
                                                    </span>
                                                </label>
                                            </div>
                                            <span className="text-sm font-semibold text-gray-900 shrink-0">
                                                {currencyFormatter.format(program.price)}
                                            </span>
                                        </div>
                                    ))}
                                </RadioGroup>

                                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                                    <span className="text-sm text-gray-700">Lab Materials & Certification</span>
                                    <Badge variant="secondary" className="bg-gray-100 text-gray-600 font-normal">
                                        Included
                                    </Badge>
                                </div>

                                <div className="flex justify-between items-center pt-2">
                                    <span className="font-semibold text-gray-900">Total Amount</span>
                                    <span className="text-lg sm:text-xl font-bold text-[#C0392B]">
                                        {selectedProgram.number !== 0
                                            ? currencyFormatter.format(selectedProgram.price)
                                            : "—"}
                                    </span>
                                </div>
                            </CardContent>
                        </Card>

                        {/* ── Payment Methods ── */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                            {/* QRIS */}
                            <Card className="border border-gray-200 bg-white shadow-sm">
                                <CardHeader className="pb-3">
                                    <CardTitle className="flex items-center justify-between text-xs font-semibold tracking-widest text-gray-500 uppercase">
                                        QRIS Payment
                                        <div className="grid grid-cols-3 gap-0.5 w-5 h-5">
                                            {[...Array(9)].map((_, i) => (
                                                <div key={i} className="bg-gray-400 rounded-[1px]" />
                                            ))}
                                        </div>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="bg-gray-50 rounded-lg flex items-center justify-center p-4 mb-3 border border-gray-100">
                                        <Image src={"/qris.jpeg"} alt="qris" width={1000} height={1000} className="w-40 h-50 bg-gray-200 rounded flex items-center justify-center text-xs text-gray-400" />
                                    </div>
                                    <p className="text-xs text-center text-gray-400">
                                        Scan with any digital wallet or banking app to pay instantly.
                                    </p>
                                </CardContent>
                            </Card>

                            {/* Bank Transfer */}
                            <Card className="border border-gray-200 bg-white shadow-sm">
                                <CardHeader className="pb-3">
                                    <CardTitle className="flex items-center justify-between text-xs font-semibold tracking-widest text-gray-500 uppercase">
                                        Bank Transfer
                                        <Building2 className="w-4 h-4 text-gray-400" />
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                                        <p className="text-xs text-gray-400 mb-0.5">Bank Name</p>
                                        <p className="text-sm font-semibold text-gray-800">Bank Mandiri</p>
                                    </div>
                                    <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                                        <p className="text-xs text-gray-400 mb-0.5">Account Number</p>
                                        <div className="flex items-center justify-between">
                                            <p className="text-sm font-semibold text-gray-800">1400024763170</p>
                                            <button onClick={handleCopy} className="text-gray-400 hover:text-gray-600 transition-colors">
                                                <Copy className="w-4 h-4" />
                                            </button>
                                        </div>
                                        {copied && <p className="text-xs text-green-500 mt-1">Copied!</p>}
                                    </div>
                                    <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                                        <p className="text-xs text-gray-400 mb-0.5">Account Name</p>
                                        <p className="text-sm font-semibold text-gray-800">NAWANG ADITA JAYANTI</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* ── Verification (upload + submit) ── */}
                    {/* Di mobile, section ini muncul di bawah setelah payment methods */}
                    <div className="flex flex-col gap-4">
                        <Card className="border border-gray-200 bg-white shadow-sm">
                            <CardHeader className="pb-3">
                                <CardTitle className="text-lg font-bold text-gray-900">
                                    Verification
                                </CardTitle>
                                <p className="text-sm text-gray-500">
                                    Please upload your payment proof to begin the automated verification process.
                                </p>
                            </CardHeader>
                            <CardContent className="space-y-5">
                                <form className="space-y-3" onSubmit={handleSubmit}>
                                    <Label className="text-sm text-gray-700">
                                        Upload Payment Receipt
                                    </Label>

                                    {/* Drop zone */}
                                    <div
                                        onClick={() => fileInputRef.current?.click()}
                                        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                                        onDragLeave={() => setIsDragging(false)}
                                        onDrop={(e) => {
                                            e.preventDefault();
                                            setIsDragging(false);
                                            handleFileChange(e.dataTransfer.files[0] ?? null);
                                        }}
                                        className={`border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors min-h-[120px] ${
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
                                                    <span className="text-gray-400">PNG, JPG or PDF (MAX. 2MB)</span>
                                                </p>
                                            </>
                                        )}
                                    </div>

                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept=".png,.jpg,.jpeg,.pdf"
                                        className="hidden"
                                        onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
                                    />

                                    <Button
                                        className="w-full bg-[#8B1A1A] hover:bg-[#6B1414] text-white font-semibold py-6 rounded-lg text-base gap-2"
                                        type="submit"
                                    >
                                        Submit Payment
                                        <Send className="w-4 h-4" />
                                    </Button>
                                </form>

                                <div className="bg-amber-50 border border-amber-100 rounded-lg p-3 flex gap-2">
                                    <Info className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                                    <p className="text-xs text-amber-700 leading-relaxed">
                                        Verification typically takes 1–2 business hours. You will receive an email confirmation.
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}