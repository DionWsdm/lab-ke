"use client";
import { hasOpenProgram } from "@/lib/registration-period";
import { formatWibDate } from "@/lib/wib-date";
import { submitRegistration } from "@/app/(main)/training/[trainingId]/payment/payment.api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import RegistrationWarning from "@/components/registration-warning";
import { checkRegistrationEmail } from "@/lib/check-registration";
import { createRegistrationSchema } from "@/lib/schemas/registration.schema";
import { registrationErrorMessage } from "@/lib/registration-errors";
import { useRegistrationStore } from "@/stores/registrationStore";
import { currencyFormatter } from "@/utils/util";
import { Building2, Copy, FileText, FlaskConical, Info, Send, Upload } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const getDateString = formatWibDate;

export default function PaymentDetail({ trainingId } : { trainingId: string })
{
    const router = useRouter();
    const {
        fullName, training, selectedProgram, setSelectedProgram,
        ktm, paymentProof, setPaymentProof,
        email, phoneNumber, university, faculty, major,
    } = useRegistrationStore();

    const [now, setNow] = useState(() => new Date());
    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);
    const [checkedEmail, setCheckedEmail] = useState("");
    const [checkError, setCheckError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const submitErrorRef = useRef<HTMLParagraphElement>(null);
    useEffect(() => {
        if (submitError) submitErrorRef.current?.focus();
    }, [submitError]);
    useEffect(() => {
        let active = true;
        if (training.id !== trainingId || !email) return;
        checkRegistrationEmail(trainingId, email).then(() => { if (active) setCheckedEmail(`${trainingId}:${email}`); }).catch((error) => { if (active) setCheckError(error.message); });
        return () => { active = false; };
    }, [trainingId, training.id, email]);
    const programs = (training.programs ?? []).filter(p => hasOpenProgram([p], now));
    const chosenProgram = programs.find(p => p.number === selectedProgram.number);

    const [fileName, setFileName] = useState<string | null>(paymentProof?.name ?? null);
    const [isDragging, setIsDragging] = useState(false);
    const [copied, setCopied] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (!training.title || training.id !== trainingId) router.replace("/training");
    }, [training.title, training.id, trainingId, router]);

    if (!training.title || training.id !== trainingId) return null;
    if (checkedEmail !== `${trainingId}:${email}` || checkError) return <div className="space-y-4"><RegistrationWarning /><p role={checkError ? "alert" : "status"} className="rounded-lg border bg-white p-4">{checkError || "Memeriksa email sebelum menampilkan pembayaran…"}</p><Button onClick={() => router.push("/training")}>Kembali ke formulir registrasi</Button></div>;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (submitting) return;
        setSubmitting(true); setSubmitError("");
        try {
            if (!chosenProgram || !hasOpenProgram([chosenProgram])) throw new Error("Pilih program yang registrasinya masih dibuka sebelum melakukan pembayaran.");
            const parsed = createRegistrationSchema.safeParse({ trainingId: training.id, fullName, university, faculty, major, email, phoneNumber, ktm, paymentProof, programNumber: selectedProgram.number });
            if (!parsed.success) {
                setSubmitError(registrationErrorMessage({ details: parsed.error.flatten().fieldErrors }));
                return;
            }
            const data = parsed.data;
            const formData = new FormData();
            for (const key of ["email", "phoneNumber", "fullName", "university", "faculty", "major"] as const) formData.append(key, data[key]);
            formData.append("ktm", data.ktm);
            formData.append("paymentProof", data.paymentProof);
            formData.append("programNumber", String(data.programNumber));

            const response = await submitRegistration(training.id, formData);
            if (!response.ok) {
                const result = await response.json();
                throw new Error(registrationErrorMessage(result));
            }
            router.push(`/training/${training.id}/registered`);
        } catch (error) {
            setSubmitError(error instanceof Error ? error.message : "Registrasi gagal dikirim");
        } finally { setSubmitting(false); }
    };

    const handleFileChange = (file: File | null) => {
        if (!file) return;
        const allowed = ["image/png", "image/jpeg", "image/webp", "application/pdf"];
        if (!allowed.includes(file.type)) {
            setSubmitError("Bukti pembayaran: gunakan berkas PNG, JPG, WebP, atau PDF (maksimal 2 MB).");
            return;
        }
        if (file.size > 2 * 1024 * 1024) {
            setSubmitError("Bukti pembayaran: ukuran berkas maksimal 2 MB.");
            return;
        }
        setSubmitError("");
        setPaymentProof(file);
        setFileName(file.name);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText("1400024763170");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };
    
    return (
        <>
        <div className="mb-6"><RegistrationWarning /></div>
        {submitError && <p ref={submitErrorRef} tabIndex={-1} role="alert" className="mb-4 whitespace-pre-line rounded-lg border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-800">{submitError}</p>}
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
                            <p className="text-sm text-gray-500">Pilih program yang registrasinya masih dibuka. Tanggal di bawah adalah jadwal event (WIB).</p>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {!programs.length && <p role="alert" className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">Tidak ada program yang registrasinya masih dibuka. Silakan kembali ke halaman training.</p>}
                            <RadioGroup
                                value={String(chosenProgram?.number ?? 0)}
                                onValueChange={(value) => {
                                    const found = programs.find((p) => p.number === Number(value));
                                    if (found) setSelectedProgram(found);
                                }}
                                className="flex flex-col gap-4 py-3 border-b border-gray-100"
                            >
                                {programs.map((program) => (
                                    <div key={program.number} className="flex items-start sm:items-center justify-between gap-3">
                                        <div className="flex items-start sm:items-center gap-3 flex-1 min-w-0">
                                            {!programs.length && <p role="alert" className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">Tidak ada program yang registrasinya masih dibuka. Silakan kembali ke halaman training.</p>}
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
                                                    Event Start Date: {getDateString(program.startDate)}<br />Event End Date: {getDateString(program.endDate)}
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
                                    {chosenProgram
                                        ? currencyFormatter.format(chosenProgram.price)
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
                                                    <span className="text-gray-400">PNG, JPG, WebP or PDF (MAX. 2MB)</span>
                                                </p>
                                            </>
                                        )}
                                    </div>

                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept=".png,.jpg,.jpeg,.webp,.pdf"
                                        className="hidden"
                                        onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
                                    />

                                    <Button
                                        className="w-full bg-[#8B1A1A] hover:bg-[#6B1414] text-white font-semibold py-6 rounded-lg text-base gap-2"
                                        type="submit" disabled={submitting || !chosenProgram}
                                    >
                                        {submitting ? "Mengirim…" : "Submit Payment"}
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
        </>
    );
}
