"use client";
import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    FlaskConical,
    Building2,
    Copy,
    Upload,
    FileText,
    Info,
    Send,
} from "lucide-react";
import { useRegistrationStore } from "@/stores/registrationStore";
import { useRouter } from "next/navigation";
import { submitRegistration } from "./payment.api";

export default function PaymentVerificationPage() {
    const { program } = useRegistrationStore();

    const router = useRouter();
    if (!program.title)
    {
        console.log("here here")
        router.replace("/training");
    }

    const registrationStore = useRegistrationStore();

    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault(); 
        try {

            const ktm = registrationStore.ktm;
            const paymentProof = registrationStore.paymentProof;
            if (!ktm || !paymentProof) {
                throw new Error("KTM and payment proof are required.");
            }

            const formData = new FormData();
            formData.append('email', registrationStore.email)
            formData.append('phoneNumber', registrationStore.phoneNumber)
            formData.append('university', registrationStore.university)
            formData.append('faculty', registrationStore.faculty)
            formData.append('major', registrationStore.major)
            formData.append('ktm', ktm)
            formData.append('paymentProof', paymentProof)

            const trainingId = program.id;

            submitRegistration(trainingId, formData).catch((error) => {
                console.error('Background submission failed:', error);
            });

            router.push(`/training/${trainingId}/registered`);       
        } catch (error) {
            console.log(error);
        }
    }

    const [fileName, setFileName] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [copied, setCopied] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const { setPaymentProof } = useRegistrationStore();
    const handleFileChange = (file: File | null) => {
        if (!file) return;

        const allowed = ["image/png", "image/jpeg", "application/pdf"];
        if (!allowed.includes(file.type)) {
            alert("Only PNG, JPG, or PDF files are allowed (max 5MB).");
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
        <div className="min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-12">
            {/* Header */}
            <div className="mb-10">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
                Payment & Verification
            </h1>
            <p className="text-gray-500 max-w-lg">
                Complete your registration for the {program.title}. Please follow the instructions below to finalize your
                training session seat.
            </p>
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="lg:col-span-2 flex flex-col gap-6">
                {/* Training Summary */}
                <Card className="border border-amber-200 bg-white shadow-sm">
                <CardHeader className="pb-3">
                    <CardTitle className="flex items-center justify-between text-[#C0392B]">
                    <span>Training Summary</span>
                    <FlaskConical className="w-5 h-5" />
                    </CardTitle>
                    <p className="text-sm text-gray-400">Selected Program</p>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-sm text-gray-700">
                        {program.title}
                    </span>
                    <span className="text-sm font-medium text-gray-900">
                        Rp 2.500.000
                    </span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-sm text-gray-700">
                        Lab Materials & Certification
                    </span>
                    <Badge
                        variant="secondary"
                        className="bg-gray-100 text-gray-600 font-normal"
                    >
                        Included
                    </Badge>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                    <span className="font-semibold text-gray-900">
                        Total Amount
                    </span>
                    <span className="text-xl font-bold text-[#C0392B]">
                        Rp 2.500.000
                    </span>
                    </div>
                </CardContent>
                </Card>

                {/* Payment Methods */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                        {/* QR Placeholder */}
                        <div className="w-32 h-32 bg-gray-200 rounded flex items-center justify-center text-xs text-gray-400">
                        QR Code
                        </div>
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
                        <p className="text-sm font-semibold text-gray-800">
                        Bank Mandiri
                        </p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                        <p className="text-xs text-gray-400 mb-0.5">
                        Account Number
                        </p>
                        <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-gray-800">
                            123-456-7890
                        </p>
                        <button
                            onClick={handleCopy}
                            className="text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <Copy className="w-4 h-4" />
                        </button>
                        </div>
                        {copied && (
                        <p className="text-xs text-green-500 mt-1">Copied!</p>
                        )}
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                        <p className="text-xs text-gray-400 mb-0.5">Account Name</p>
                        <p className="text-sm font-semibold text-gray-800">
                        EECL Labs
                        </p>
                    </div>
                    </CardContent>
                </Card>
                </div>
            </div>

            {/* Right Column — Verification */}
            <div className="flex flex-col gap-4">
                <Card className="border border-gray-200 bg-white shadow-sm">
                <CardHeader className="pb-3">
                    <CardTitle className="text-lg font-bold text-gray-900">
                    Verification
                    </CardTitle>
                    <p className="text-sm text-gray-500">
                    Please upload your payment proof to begin the automated
                    verification process.
                    </p>
                </CardHeader>
                <CardContent className="space-y-5">
                    {/* Upload */}
                    <form className="space-y-1.5" onSubmit={handleSubmit}>
                        <Label className="text-sm text-gray-700">
                            Upload Payment Receipt
                        </Label>
                        <div
                            onClick={() => fileInputRef.current?.click()}
                            onDragOver={(e) => {
                            e.preventDefault();
                            setIsDragging(true);
                            }}
                            onDragLeave={() => setIsDragging(false)}
                            onDrop={(e) => {
                            e.preventDefault();
                            setIsDragging(false);
                            handleFileChange(e.dataTransfer.files[0] ?? null);
                            }}
                            className={`border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors ${
                            isDragging
                                ? "border-[#C0392B] bg-red-50"
                                : "border-gray-200 hover:border-gray-300 bg-gray-50"
                            }`}
                        >
                            {fileName ? (
                            <>
                                <FileText className="w-7 h-7 text-[#C0392B]" />
                                <p className="text-xs text-gray-700 font-medium text-center break-all">
                                {fileName}
                                </p>
                            </>
                            ) : (
                            <>
                                <Upload className="w-7 h-7 text-[#C0392B]" />
                                <p className="text-xs text-gray-500 text-center">
                                Click to upload or drag and drop
                                <br />
                                <span className="text-gray-400">
                                    PNG, JPG or PDF (MAX. 5MB)
                                </span>
                                </p>
                            </>
                            )}
                        </div>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept=".png,.jpg,.jpeg,.pdf"
                            className="hidden"
                            onChange={(e) =>
                            handleFileChange(e.target.files?.[0] ?? null)
                            }
                        />
                        {/* Submit */}
                        <Button className="w-full bg-[#8B1A1A] hover:bg-[#6B1414] text-white font-semibold py-6 rounded-lg text-base gap-2" type="submit">
                            Submit Payment
                            <Send className="w-4 h-4" />
                        </Button>
                    </form>

                    {/* Info */}
                    <div className="bg-amber-50 border border-amber-100 rounded-lg p-3 flex gap-2">
                    <Info className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                    <p className="text-xs text-amber-700 leading-relaxed">
                        Verification typically takes 1–2 business hours.
                        You will receive an email confirmation.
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