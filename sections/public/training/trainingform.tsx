import { Card } from "@/components/ui/card";
import type { Training } from "@/interfaces/interface";
import { useRef, useState, useEffect } from "react";
import { getDateString } from "@/utils/util";
import { useRegistrationStore } from "@/stores/registrationStore";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Upload } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

function Training({ training, selectedTraining, onClick }: { training: Training, selectedTraining: string, onClick: () => void })
{
    const { title, startDate } = training;
    const isSelected = title === selectedTraining;

    if (isSelected)
        return (
            <div className="flex flex-col p-3 justify-center bg-base-primary text-white hover:cursor-pointer" onClick={onClick}>
                <p className="text-b5">Start: {startDate.toLocaleDateString().replaceAll('/', '-')}</p>
                <p className="text-b3">{title}</p>
            </div>
        );
    else
        return (
            <div className="flex flex-col p-3 justify-center bg-gray-100 border-l-base-primary border-l-4 hover:cursor-pointer" onClick={onClick}>
                <p className="text-base-primary text-b5">Start: {startDate.toLocaleDateString().replaceAll('/', '-')}</p>
                <p className="font-medium text-b3">{title}</p>
            </div>
        );
}

function Availables({ trainings, selectedTrainingIndex, setSelectedTrainingIndex }: { trainings: Training[], selectedTrainingIndex: number, setSelectedTrainingIndex: (index: number) => void })
{
    return (
        <Card className="flex flex-col gap-4 p-6 shadow-lg">
            <div className="flex items-center gap-2">
                <p className="text-2xl font-semibold">Available Training & Seminars</p>
            </div>
            <div className="flex flex-col gap-3">
                {trainings.map((training, index) => <Training training={training} key={index} selectedTraining={trainings[selectedTrainingIndex].title} onClick={() => setSelectedTrainingIndex(index)}/>)}
            </div>
        </Card> 
    );
}

function Form({ training }: { training: Training })
{
    const { title, startDate, endDate, registrationStartDate, registrationEndDate, detailUrl, price } = training
    const { 
        fullName, setFullName, 
        university, setUniversity, 
        department, setDepartment, 
        program, setProgram,
        email, setEmail, 
        ktm, setKtm
    } = useRegistrationStore();
    
    // Tambahan: state untuk tracking apakah sudah pernah submit
    const [submitted, setSubmitted] = useState(false);
    const [agreedToTerms, setAgreedToTerms] = useState(false);

    useEffect(() => {
            setProgram(training.title);
        }, [training.title, setProgram]
    );

    const inputRef = useRef<HTMLInputElement>(null);

    const router = useRouter();
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitted(true);

        // Validasi manual untuk ktm dan terms
        if (!ktm || !agreedToTerms) return;

        router.push(`/training/${training.id}/payment`);
    };

    return (
        <Card className="flex flex-col gap-10 w-full p-12">
            <div className="flex flex-col gap-3">
                <div className="flex justify-between">
                    <p className="text-3xl font-semibold">{title} Registration Something Something</p>
                    <div className="flex flex-col gap-2 items-center">
                        <p className="text-base-primary">Price: {price}</p>
                        <a href={detailUrl} className="flex rounded-full bg-base-primary text-white font-semibold h-10 w-40 items-center justify-center hover:cursor-pointer hover:bg-black">See Details</a>
                    </div>
                </div>
                <div className="flex gap-4 items-center font-medium">
                    <p className="text-[#013880]">Event Date: {getDateString(startDate)} - {getDateString(endDate)}</p>
                    <p className="text-base-primary">Registration Date: {getDateString(registrationStartDate)} - {getDateString(registrationEndDate)}</p>
                </div>
                <div className="flex flex-col gap-1 text-text-primary">
                    <p>Please complete the form below to secure your spot in our upcoming training sessions.</p>
                    <p>Fields marked with <span className="text-base-primary">*</span> are mandatory.</p>
                </div>
            </div>

            <form className="flex flex-col gap-5 w-full" onSubmit={handleSubmit}>
                <div className="flex flex-row gap-5 w-full">
                    <div className="flex flex-col gap-1 w-full">
                        <Label htmlFor="fullname-input">Full Name <span className="text-base-primary">*</span></Label>
                        <Input value={fullName} onChange={(e) => setFullName(e.target.value)} id="fullname-input" type="text" placeholder="John Doe" required className="w-full h-14 bg-[#F8F9FA] rounded-none"/>
                    </div>
                    <div className="flex flex-col gap-1 w-full">
                        <Label htmlFor="university-input">University <span className="text-base-primary">*</span></Label>
                        <Input value={university} id="university-input" onChange={(e) => setUniversity(e.target.value)} type="text" placeholder="Universitas Indonesia" required className="w-full h-14 bg-[#F8F9FA] rounded-none"/>
                    </div>
                </div>
                <div className="flex flex-row gap-5 w-full">
                    <div className="flex flex-col gap-1 w-full">
                        <Label htmlFor="department-input">Department <span className="text-base-primary">*</span></Label>
                        <Input value={department} onChange={(e) => setDepartment(e.target.value)} id="department-input" type="text" placeholder="Electrical Engineering" required className="w-full h-14 bg-[#F8F9FA] rounded-none"/>
                    </div>
                    <div className="flex flex-col gap-1 w-full">
                        <Label htmlFor="email-input">Email Address <span className="text-base-primary">*</span></Label>
                        <Input value={email} id="email-input" onChange={(e) => setEmail(e.target.value)} type="email" placeholder="something@gmail.com" required className="w-full h-14 bg-[#F8F9FA] rounded-none"/>
                    </div>
                </div>
                <div className="flex flex-row gap-5 w-full">
                    <div className="flex flex-col gap-1 w-full">
                        <Label htmlFor="ktm-input">
                            Student Identity Card (Kartu Tanda Mahasiswa) <span className="text-base-primary">*</span>
                        </Label>

                        <input
                            id="ktm-input"
                            ref={inputRef}
                            type="file"
                            accept=".jpg,.jpeg,.png"
                            className="hidden"
                            onChange={(e) => {
                                setKtm(e.target.files?.[0] ?? null);
                            }}
                        />

                        <button
                            type="button"
                            onClick={() => inputRef.current?.click()}
                            // Tambahan: border merah jika belum diisi setelah submit
                            className={`flex h-14 w-full items-center justify-center gap-2 border border-dashed bg-gray-100 ${
                                submitted && !ktm ? "border-red-500 bg-red-50" : ""
                            }`}
                        >
                            <Upload className="size-5" />
                            {ktm ? ktm.name : "Upload KTM"}
                        </button>

                        {/* Pesan error KTM */}
                        {submitted && !ktm && (
                            <p className="text-sm text-red-500 mt-1">Student Identity Card is required.</p>
                        )}
                    </div>
                </div>
                <div className="flex flex-col gap-1">
                    <div className="flex gap-2">
                        <Checkbox
                            id="terms-checkbox"
                            name="terms-checkbox"
                            // Tambahan: controlled checkbox
                            checked={agreedToTerms}
                            onCheckedChange={(checked) => setAgreedToTerms(checked === true)}
                            // Tambahan: border merah jika belum dicentang setelah submit
                            className={submitted && !agreedToTerms ? "border-red-500" : ""}
                        />
                        <Label htmlFor="terms-checkbox">
                            I agree to the EECL Privacy Policy regarding my personal data usage for registration.{" "}
                            <span className="text-base-primary">*</span>
                        </Label>
                    </div>
                    {/* Pesan error terms */}
                    {submitted && !agreedToTerms && (
                        <p className="text-sm text-red-500 mt-1">You must agree to the Privacy Policy to continue.</p>
                    )}
                </div>
                <Button className="h-10 w-50 rounded-none" type="submit">Continue to Payment</Button>         
            </form>
        </Card>
    );
}

export default function TrainingForm()
{
    
    const trainings: Training[] = [
        {
            id: "1",
            startDate: new Date(),
            title: "Power Converter Training",
            endDate: new Date(),
            registrationStartDate: new Date(),
            registrationEndDate: new Date(),
            detailUrl: "https://www.instagram.com/p/DRW1f77CVMR/?utm_source=ig_web_copy_link&igsh=NTc4MTIwNjQ2YQ==",
            price: "Rp150.000,00"
        },
        {
            id: "2",
            startDate: new Date(),
            title: "Renewable Energy Integration Training",
            endDate: new Date(),
            registrationStartDate: new Date(),
            registrationEndDate: new Date(),
            detailUrl: "https://www.instagram.com/p/DRW1f77CVMR/?utm_source=ig_web_copy_link&igsh=NTc4MTIwNjQ2YQ==",
            price: "Rp150.000,00"
        },
        {
            id: "3",
            startDate: new Date(),
            title: "Advanced Control Systems Training",
            endDate: new Date(),
            registrationStartDate: new Date(),
            registrationEndDate: new Date(),
            detailUrl: "https://www.instagram.com/p/DRW1f77CVMR/?utm_source=ig_web_copy_link&igsh=NTc4MTIwNjQ2YQ==",
            price: "Rp150.000,00"
        }
    ]

    const [selectedTrainingIndex, setSelectedTrainingIndex] = useState(0); 
    
    return (
        <div className="flex gap-5">
            <div className="flex flex-col gap-5">
                <Availables trainings={trainings} selectedTrainingIndex={selectedTrainingIndex} setSelectedTrainingIndex={setSelectedTrainingIndex}/>
            </div>
            <Form training={trainings[selectedTrainingIndex]}/>
        </div>
    );
}