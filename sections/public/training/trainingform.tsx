"use client"
import { Card } from "@/components/ui/card";
import { useRef, useState, useEffect } from "react";
import { useRegistrationStore } from "@/stores/registrationStore";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Upload, MapPin, CalendarDays, BadgeCheck, FileUser, ChevronDown, ChevronUp } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { getAvailableTrainings } from "@/app/(main)/training/training.api";
import type { Training } from "@/interfaces/interface";
import Image from "next/image";

function getDateString(date: string | Date, type?: string): string {
    const iso = typeof date === "string" ? date : date.toISOString();
    const [datePart, timePart] = iso.split("T");
    const [year, month, day] = datePart.split("-");
    const [hour, minute] = type === "end" ? ["23", "59"] : timePart.replace("Z", "").split(":");
    const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    return `${day} ${months[Number(month) - 1]} ${year}, ${hour}.${minute}`;
}

// ── About Section ────────────────────────────────────────────────────────────

export function About() {
    const desc = "The Electric Energy Conversion Laboratory (EECL) offers world-class training programs designed for professionals, graduate researchers, and industry partners. Our curriculum bridges the gap between theoretical power electronics and practical laboratory implementation."
    return (
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-center">
            {/* Text */}
            <div className="flex flex-col gap-5 flex-1">
                <p className="text-h3 spacing text-2xl sm:text-3xl lg:text-h3 font-bold leading-snug">
                    Advanced Training & Research Seminars
                </p>
                <p className="text-text-primary text-b2 text-sm sm:text-base">{desc}</p>
                <div className="flex flex-wrap gap-3 items-center text-b4 font-medium">
                    <div className="flex gap-1 items-center text-base-primary">
                        <BadgeCheck className="size-5" />
                        <p>Certified Programs</p>
                    </div>
                    <div className="flex gap-1 items-center text-[#013880]">
                        <FileUser className="size-5" />
                        <p>Hands-on Lab Work</p>
                    </div>
                </div>
            </div>

            {/* Image */}
            <div className="w-full lg:w-auto shrink-0">
                <Image
                    src="/training.jpg"
                    alt="training"
                    width={1000}
                    height={1000}
                    className="w-full lg:w-120 max-h-64 lg:max-h-none object-cover object-center rounded-lg"
                />
            </div>
        </div>
    );
}

// ── Training Item ────────────────────────────────────────────────────────────

function TrainingItem({ training, isSelected, onClick }: {
    training: Training;
    isSelected: boolean;
    onClick: () => void;
}) {
    const regisEnd = new Date(training.regisStartDate);
    regisEnd.setDate(regisEnd.getDate() + training.regisDuration);

    if (isSelected)
        return (
            <div
                className="flex flex-col p-3 justify-center bg-base-primary text-white hover:cursor-pointer"
                onClick={onClick}
            >
                <p className="text-xs opacity-80">
                    Regis: {new Date(training.regisStartDate).toLocaleDateString("id-ID")} – {regisEnd.toLocaleDateString("id-ID")}
                </p>
                <p className="text-sm font-semibold">{training.title}</p>
            </div>
        );

    return (
        <div
            className="flex flex-col p-3 justify-center bg-gray-100 border-l-base-primary border-l-4 hover:cursor-pointer"
            onClick={onClick}
        >
            <p className="text-base-primary text-xs">
                Regis: {new Date(training.regisStartDate).toLocaleDateString("id-ID")} – {regisEnd.toLocaleDateString("id-ID")}
            </p>
            <p className="font-medium text-sm">{training.title}</p>
        </div>
    );
}

// ── Availables (sidebar) ─────────────────────────────────────────────────────

function Availables({ trainings, selectedTrainingIndex, setSelectedTrainingIndex }: {
    trainings: Training[];
    selectedTrainingIndex: number;
    setSelectedTrainingIndex: (index: number) => void;
}) {
    const [open, setOpen] = useState(false);

    return (
        <Card className="shadow-lg p-6 w-full lg:w-72 shrink-0">
            {/* Header — di mobile bisa di-toggle */}
            <button
                className="flex items-center justify-between w-full lg:cursor-default"
                onClick={() => setOpen((v) => !v)}
                type="button"
            >
                <p className="text-lg sm:text-2xl font-semibold text-left">
                    Available Training & Seminars
                </p>
                <span className="lg:hidden text-gray-400 shrink-0 ml-2">
                    {open ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </span>
            </button>

            {/* List — selalu tampil di desktop, toggle di mobile */}
            <div className={`flex flex-col gap-3 mt-4 ${open ? "flex" : "hidden"} lg:flex`}>
                {trainings.map((training, index) => (
                    <TrainingItem
                        key={index}
                        training={training}
                        isSelected={index === selectedTrainingIndex}
                        onClick={() => {
                            setSelectedTrainingIndex(index);
                            setOpen(false); // tutup dropdown setelah pilih di mobile
                        }}
                    />
                ))}
            </div>
        </Card>
    );
}

// ── Form ─────────────────────────────────────────────────────────────────────

function Form({ training }: { training: Training }) {
    const { title, regisStartDate, regisDuration } = training;
    const {
        fullName, setFullName,
        university, setUniversity,
        faculty, setFaculty,
        major, setMajor,
        setTraining,
        phoneNumber, setPhoneNumber,
        email, setEmail,
        ktm, setKtm,
    } = useRegistrationStore();

    useEffect(() => {
        setTraining(training);
    }, [training.id]);

    const [submitted, setSubmitted] = useState(false);
    const [agreedToTerms, setAgreedToTerms] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const router = useRouter();

    const regisStartDateFix = new Date(regisStartDate);
    const regisEndDate = new Date(regisStartDate);
    regisEndDate.setDate(regisStartDateFix.getDate() + regisDuration);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitted(true);
        if (!ktm || !agreedToTerms) return;
        router.push(`/training/${training.id}/payment`);
    };

    const desc = "The Energy Conversion Laboratory proudly presents an exclusive online training program designed for professionals, researchers, students, and solar engineers who want to master photovoltaic (PV) system simulation using PVsyst. Scheduled for July 18–19, 2026, this intensive two-day training covers the fundamentals of PV systems, On-Grid, Off-Grid, and Solar Pumping PV systems through interactive lectures and hands-on mini projects guided by experienced instructors.";
    const benefits = ["Certificate of Completion", "Comprehensive Training Modules", "Full Zoom Training Recordings (Replay Access)", "Hands-on Mini Project", "Exclusive Consultation Sessions"];

    return (
        <Card className="flex flex-col gap-8 w-full p-6 sm:p-10 lg:p-12">
            {/* Header */}
            <div className="flex flex-col gap-3">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
                    <p className="text-xl sm:text-2xl lg:text-3xl font-semibold leading-snug">
                        {title} Registration
                    </p>
                </div>
                <div className="flex flex-wrap gap-3 items-center font-medium text-sm">
                    <div className="flex items-center gap-1.5 text-base-primary">
                        <CalendarDays className="w-4 h-4" />
                        <p>Registration: {getDateString(regisStartDateFix)} – {getDateString(regisEndDate, "end")}</p>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#013880]">
                        <MapPin className="w-4 h-4" />
                        <p>{training.location}</p>
                    </div>
                </div>
                <div className="flex flex-wrap gap-3 items-center font-medium text-sm text-justify">
                    {desc}
                </div>
                <div className="flex flex-col font-medium text-sm text-justify">
                    <p>Participants will receive:</p>
                    {benefits.map((benefit, index) => <p className="text-base-primary">{index+1}. {benefit}</p>)}
                </div>
                <div className="flex flex-col gap-1 text-text-primary text-sm">
                    <p>Please complete the form below to secure your spot in our upcoming training sessions.</p>
                    <p>Fields marked with <span className="text-base-primary">*</span> are mandatory.</p>
                </div>
            </div>

            <form className="flex flex-col gap-5 w-full" onSubmit={handleSubmit}>
                {/* Full Name + University */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="fullname-input">Full Name <span className="text-base-primary">*</span></Label>
                        <Input value={fullName} onChange={(e) => setFullName(e.target.value)} id="fullname-input" type="text" placeholder="John Doe" required className="h-12 sm:h-14 bg-[#F8F9FA] rounded-none" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="university-input">University / Institution<span className="text-base-primary">*</span></Label>
                        <Input value={university} id="university-input" onChange={(e) => setUniversity(e.target.value)} type="text" placeholder="Universitas Indonesia" required className="h-12 sm:h-14 bg-[#F8F9FA] rounded-none" />
                    </div>
                </div>

                {/* Faculty + Major */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="faculty-input">Faculty<span className="text-base-primary">*</span></Label>
                        <p>(if you are not a student, please fill “–” in this field.)</p>
                        <Input value={faculty} onChange={(e) => setFaculty(e.target.value)} id="faculty-input" type="text" placeholder="Fakultas Teknik" required className="h-12 sm:h-14 bg-[#F8F9FA] rounded-none" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="major-input">Major<span className="text-base-primary">*</span></Label>
                        <p>(if you are not a student, please fill “–” in this field.)</p>
                        <Input value={major} id="major-input" onChange={(e) => setMajor(e.target.value)} type="text" placeholder="Teknik Elektro" required className="h-12 sm:h-14 bg-[#F8F9FA] rounded-none" />
                    </div>
                </div>

                {/* Phone + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="phone-input">Phone Number (WhatsApp) <span className="text-base-primary">*</span></Label>
                        <Input value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} id="phone-input" type="text" placeholder="081234567891" required className="h-12 sm:h-14 bg-[#F8F9FA] rounded-none" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="email-input">Email Address <span className="text-base-primary">*</span></Label>
                        <Input value={email} id="email-input" onChange={(e) => setEmail(e.target.value)} type="email" placeholder="something@gmail.com" required className="h-12 sm:h-14 bg-[#F8F9FA] rounded-none" />
                    </div>
                </div>

                {/* KTM Upload */}
                <div className="flex flex-col gap-1">
                    <Label htmlFor="ktm-input">
                        Student Identity Card (KTM) / Employee ID Card / Other ID Card <span className="text-base-primary">*</span>
                    </Label>
                    <input
                        id="ktm-input"
                        ref={inputRef}
                        type="file"
                        accept=".jpg,.jpeg,.png"
                        className="hidden"
                        onChange={(e) => setKtm(e.target.files?.[0] ?? null)}
                    />
                    <button
                        type="button"
                        onClick={() => inputRef.current?.click()}
                        className={`flex h-12 sm:h-14 w-full items-center justify-center gap-2 border border-dashed bg-gray-100 text-sm ${
                            submitted && !ktm ? "border-red-500 bg-red-50" : ""
                        }`}
                    >
                        <Upload className="size-4" />
                        {ktm ? ktm.name : "Upload KTM"}
                    </button>
                    {submitted && !ktm && (
                        <p className="text-sm text-red-500 mt-1">Identity Card is required.</p>
                    )}
                </div>

                {/* Terms */}
                <div className="flex flex-col gap-1">
                    <div className="flex gap-2 items-start">
                        <Checkbox
                            id="terms-checkbox"
                            checked={agreedToTerms}
                            onCheckedChange={(checked) => setAgreedToTerms(checked === true)}
                            className={`mt-0.5 ${submitted && !agreedToTerms ? "border-red-500" : ""}`}
                        />
                        <Label htmlFor="terms-checkbox" className="text-sm leading-relaxed">
                            I agree to the EECL Privacy Policy regarding my personal data usage for registration.{" "}
                            <span className="text-base-primary">*</span>
                        </Label>
                    </div>
                    {submitted && !agreedToTerms && (
                        <p className="text-sm text-red-500 mt-1">You must agree to the Privacy Policy to continue.</p>
                    )}
                </div>

                <Button className="h-10 w-full sm:w-50 rounded-none" type="submit">
                    Continue to Payment
                </Button>
            </form>
        </Card>
    );
}

// ── Main Export ───────────────────────────────────────────────────────────────

export default function TrainingForm() {
    const [trainings, setTrainings] = useState<Training[]>([]);
    const [selectedTrainingIndex, setSelectedTrainingIndex] = useState(0);

    useEffect(() => {
        const loadTrainings = async () => {
            const data = await getAvailableTrainings();
            setTrainings(data ?? []);
        };
        loadTrainings();
    }, []);

    if (!trainings.length)
        return (
            <div className="flex flex-col gap-5 w-full max-w-7xl">
                <p className="text-h4 text-xl sm:text-2xl font-bold">Training Registration</p>
                <p className="text-sm sm:text-base">Currently, there are no trainings available for registration.</p>
            </div>
        );

    return (
        <div className="flex flex-col gap-5 w-full max-w-7xl">
            <p className="text-h4 text-xl sm:text-2xl font-bold">Training Registration</p>

            {/* Mobile/Tablet: stack vertikal. Desktop: side by side */}
            <div className="flex flex-col lg:flex-row gap-5 w-full items-start">
                <Availables
                    trainings={trainings}
                    selectedTrainingIndex={selectedTrainingIndex}
                    setSelectedTrainingIndex={setSelectedTrainingIndex}
                />
                <Form key={trainings[selectedTrainingIndex].id} training={trainings[selectedTrainingIndex]} />
            </div>
        </div>
    );
}