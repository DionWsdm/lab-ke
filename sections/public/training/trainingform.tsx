"use client";
import { formatWibDate } from "@/lib/wib-date";
import { Card } from "@/components/ui/card";
import { useRef, useState, useEffect } from "react";
import { useRegistrationStore } from "@/stores/registrationStore";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Upload, MapPin, CalendarDays, BadgeCheck, FileUser, ChevronDown, ChevronUp, Loader2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { getAvailableTrainings } from "@/app/(main)/training/training.api";
import type { TrainingStore } from "@/interfaces/interface";
import RegistrationWarning from "@/components/registration-warning";
import { checkRegistrationEmail } from "@/lib/check-registration";
import { registrationDetailsSchema } from "@/lib/schemas/registration.schema";
import { registrationErrorMessage } from "@/lib/registration-errors";
import Image from "next/image";
import TrainingContact from "@/components/training-contact";

const formatDate = formatWibDate;

export function About() {
    const desc = "The Electric Energy Conversion Laboratory (EECL) offers world-class training programs designed for professionals, graduate researchers, and industry partners. Our curriculum bridges the gap between theoretical power electronics and practical laboratory implementation."
    return (
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-center">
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

function TrainingItem({ training, isSelected, onClick }: {
    training: TrainingStore;
    isSelected: boolean;
    onClick: () => void;
}) {
    if (isSelected)
        return (
            <div
                className="flex flex-col p-3 justify-center bg-base-primary text-white hover:cursor-pointer"
                onClick={onClick}
            >
                <p className="text-xs opacity-80">
                    Regis: {new Date(training.regisStartDate).toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta" })} – {new Date(training.regisEndDate).toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta" })}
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
                Regis: {new Date(training.regisStartDate).toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta" })} – {new Date(training.regisEndDate).toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta" })}
            </p>
            <p className="font-medium text-sm">{training.title}</p>
        </div>
    );
}

function Availables({ trainings, selectedTrainingIndex, setSelectedTrainingIndex }: {
    trainings: TrainingStore[];
    selectedTrainingIndex: number;
    setSelectedTrainingIndex: (index: number) => void;
}) {
    const [open, setOpen] = useState(false);

    return (
        <Card className="shadow-lg p-6 w-full lg:w-72 shrink-0">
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

            <div className={`flex flex-col gap-3 mt-4 ${open ? "flex" : "hidden"} lg:flex`}>
                {trainings.map((training, index) => (
                    <TrainingItem
                        key={index}
                        training={training}
                        isSelected={index === selectedTrainingIndex}
                        onClick={() => {
                            setSelectedTrainingIndex(index);
                            setOpen(false); 
                        }}
                    />
                ))}
            </div>
        </Card>
    );
}

function Form({ training }: { training: TrainingStore }) {
    const { title, regisStartDate, regisEndDate } = training;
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
    }, [training, setTraining]);

    const [checking, setChecking] = useState(false);
    const [emailError, setEmailError] = useState("");
    const [phoneError, setPhoneError] = useState("");
    const [formError, setFormError] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [agreedToTerms, setAgreedToTerms] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const router = useRouter();

    const regisStartDateFix = new Date(regisStartDate);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitted(true);
        const parsed = registrationDetailsSchema.safeParse({ trainingId: training.id, fullName, university, faculty, major, email, phoneNumber, ktm });
        if (!parsed.success) {
            setFormError(registrationErrorMessage({ details: parsed.error.flatten().fieldErrors }));
            setPhoneError(parsed.error.flatten().fieldErrors.phoneNumber?.[0] ?? "");
            return;
        }
        setFormError(""); setPhoneError("");
        setPhoneNumber(parsed.data.phoneNumber);
        setEmail(parsed.data.email);
        if (!ktm || !agreedToTerms) return;
        setChecking(true); setEmailError("");
        try {
            await checkRegistrationEmail(training.id, parsed.data.email);
            router.push(`/training/${training.id}/payment`);
        } catch (error) { setEmailError(error instanceof Error ? error.message : "Email belum dapat diperiksa"); }
        finally { setChecking(false); }
    };

    const benefits = training.benefits ? training.benefits.split("~") : [];

    return (
        <Card className="flex flex-col gap-8 w-full p-6 sm:p-10 lg:p-12">
            <div className="flex flex-col gap-3">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
                    <p className="text-xl sm:text-2xl lg:text-3xl font-semibold leading-snug">
                        {title} Registration
                    </p>
                </div>
                <div className="flex flex-wrap gap-3 items-center font-medium text-sm">
                    <div className="flex items-center gap-1.5 text-base-primary">
                        <CalendarDays className="w-4 h-4" />
                        <p>Registration: {formatDate(regisStartDateFix)} – {formatDate(regisEndDate)}</p>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#013880]">
                        <MapPin className="w-4 h-4" />
                        <p>{training.location}</p>
                    </div>
                </div>
                <div className="flex flex-wrap gap-3 items-center font-medium text-sm text-justify">
                    {training.description}
                </div>
                <div className="flex flex-col font-medium text-sm text-justify">
                    <p>Participants will receive:</p>
                    {benefits.map((benefit, index) => <p className="text-base-primary" key={index}>{index+1}. {benefit}</p>)}
                </div>
                <div className="flex flex-col gap-1 text-text-primary text-sm">
                    <p>Please complete the form below to secure your spot in our upcoming training sessions.</p>
                    <p>Fields marked with <span className="text-base-primary">*</span> are mandatory.</p>
                </div>
            </div>

            <TrainingContact contact={training.contactPerson}/>
            <RegistrationWarning />
            {emailError && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">{emailError}</p>}
            <form noValidate className="flex flex-col gap-5 w-full" onSubmit={handleSubmit}>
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="phone-input">Phone Number (WhatsApp) <span className="text-base-primary">*</span></Label>
                        <Input value={phoneNumber} onChange={(e) => { setPhoneNumber(e.target.value); setPhoneError(""); }} id="phone-input" type="tel" inputMode="tel" autoComplete="tel" placeholder="+6281234567890" maxLength={16} required aria-invalid={!!phoneError} aria-describedby={phoneError ? "phone-help phone-error" : "phone-help"} className="h-12 sm:h-14 bg-[#F8F9FA] rounded-none" />
                        <p id="phone-help" className="text-xs text-gray-500">Use 10–15 digits, with an optional + at the start, e.g. +6281234567890 or 081234567890.</p>
                        {phoneError && <p id="phone-error" role="alert" className="text-sm text-red-600">{phoneError}</p>}
                    </div>
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="email-input">Email Address <span className="text-base-primary">*</span></Label>
                        <Input value={email} id="email-input" onChange={(e) => setEmail(e.target.value)} type="email" placeholder="something@gmail.com" required className="h-12 sm:h-14 bg-[#F8F9FA] rounded-none" />
                    </div>
                </div>

                <div className="flex flex-col gap-1">
                    <Label htmlFor="ktm-input">
                        Student Identity Card (KTM) / Employee ID Card / Other ID Card <span className="text-base-primary">*</span>
                    </Label>
                    <input
                        id="ktm-input"
                        ref={inputRef}
                        type="file"
                        accept=".jpg,.jpeg,.png,.webp,.pdf"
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

                {formError && <div role="alert" className="whitespace-pre-line rounded-lg border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-800"><p className="mb-2 font-semibold">Periksa kembali data berikut:</p>{formError}</div>}
                <Button className="h-10 w-full sm:w-50 rounded-none" type="submit" disabled={checking}>
                    {checking ? "Memeriksa email…" : "Continue to Payment"}
                </Button>
            </form>
        </Card>
    );
}

export default function TrainingForm() {
    const [trainings, setTrainings] = useState<TrainingStore[]>([]);
    const [selectedTrainingIndex, setSelectedTrainingIndex] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadTrainings = async () => {
            const data = await getAvailableTrainings();

            const filtered = data.filter((training) => {
                const nowTime = new Date().getTime();
                const startDate = new Date(training.regisStartDate);
                const endDate = new Date(training.regisEndDate);
                return nowTime >= startDate.getTime() && nowTime < endDate.getTime();
            })

            setTrainings(filtered ?? []);
            setLoading(false);
        };
        loadTrainings();
    }, []);

    if (!trainings.length && !loading)
        return (
            <div className="flex flex-col gap-5 w-full max-w-7xl">
                <p className="text-h4 text-xl sm:text-2xl font-bold">Training Registration</p>
                <p className="text-sm sm:text-base">Currently, there are no trainings available for registration.</p>
            </div>
        );

    return (
        <div className="flex flex-col gap-5 w-full max-w-7xl">
            <p className="text-h4 text-xl sm:text-2xl font-bold">Training Registration</p>
            {loading ?
                (
                    <div className="flex items-center justify-center py-24 text-gray-400 gap-2">
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span className="text-sm">Memuat data...</span>
                    </div>
                ) : (
                <div className="flex flex-col lg:flex-row gap-5 w-full items-start">
                    <Availables
                        trainings={trainings}
                        selectedTrainingIndex={selectedTrainingIndex}
                        setSelectedTrainingIndex={setSelectedTrainingIndex}
                    />
                    <Form key={trainings[selectedTrainingIndex].id} training={trainings[selectedTrainingIndex]} />
                </div>
        
                )
            }
        </div>
    );
}
