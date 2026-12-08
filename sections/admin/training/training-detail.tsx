"use client";
import TrainingContact from "@/components/training-contact";
import ExportRegistrationsButton from "@/components/export-registrations-button";
import CreateProgramDialog from "@/components/dialogs/create-program-dialog";
import DeleteProgramDialog from "@/components/dialogs/delete-program-dialog";
import DeleteTrainingDialog from "@/components/dialogs/delete-training-dialog";
import EditProgramDialog from "@/components/dialogs/edit-program-dialog";
import EditTrainingEmailDialog from "@/components/dialogs/edit-training-email-dialog";
import EditTrainingDialog from "@/components/dialogs/edit-training-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { matchesRegistrant } from "@/lib/registrant-search";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrainingSpecific } from "@/interfaces/interface";
import { CalendarDays, ChevronLeft, Clock, FlaskConical, LayoutList, MapPin, Search, Users, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { formatDate, formatPrice } from "@/utils/util";
import { RegistrantCard } from "@/components/registrantcard";

export default function TrainingDetail({ training } : { training: TrainingSpecific })
{

    const router = useRouter();
    const [search, setSearch] = useState("");

    if (!training) {
        return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-3 text-gray-400">
            <FlaskConical className="w-10 h-10 opacity-30" />
            <p className="text-sm">Training tidak ditemukan.</p>
            <Button variant="outline" onClick={() => router.back()} className="mt-2">Kembali</Button>
        </div>
        );
    };

    const trainingInput = {
        ...training,
        contactPerson: training.contactPerson ?? undefined,
        registReceivedSubject: training.registReceivedSubject ?? "",
        registReceivedBody: training.registReceivedBody ?? "",
        registVerifiedSubject: training.registVerifiedSubject ?? "",
        registVerifiedBody: training.registVerifiedBody ?? "",
        registRejectedSubject: training.registRejectedSubject ?? "",
        registRejectedBody: training.registRejectedBody ?? "",
    };

    const sortedRegistrants = [...training.regisration].sort((a, b) => {
        if (a.isVerified === "PENDING" && b.isVerified !== "PENDING") return -1;
        if (a.isVerified !== "PENDING" && b.isVerified === "PENDING") return 1;
        return 0;
    });

    const pendingCount = training.regisration.filter((r) => r.isVerified === "PENDING").length;
    const verifiedCount = training.regisration.filter((r) => r.isVerified === "VERIFIED").length;
    const rejectedCount = training.regisration.filter((r) => r.isVerified === "REJECTED").length;
    const filteredRegistrants = sortedRegistrants.filter((registrant) => matchesRegistrant(registrant, search));

    return (
        <div className="min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 lg:py-12">
            {/* Back button */}
            <button
                onClick={() => router.back()}
                className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-600 transition-colors mb-6"
            >
                <ChevronLeft className="w-4 h-4" />
                Kembali ke daftar training
            </button>

            <div className="flex flex-col justify-between gap-4 sm:flex-row">
            <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#8B1A1A]/10 flex items-center justify-center shrink-0">
                    <FlaskConical className="w-5 h-5 sm:w-6 sm:h-6 text-[#8B1A1A]" />
                </div>
                <div>
                    <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 leading-snug">
                                {training.title}
                            </h1>
                            <p className="text-[#C0392B] font-semibold mt-1 text-sm sm:text-base">
                                {training.priceFrom === training.priceTo
                                    ? formatPrice(training.priceFrom)
                                    : `${formatPrice(training.priceFrom)} – ${formatPrice(training.priceTo)}`}
                            </p>
                        </div>
                    </div>
                    <div className="mb-6 flex shrink-0 flex-col gap-2 sm:mb-0">
                        <EditTrainingDialog trainingId={training.id} trainingTitle={training.title} trainingInput={trainingInput}/>
                        <EditTrainingEmailDialog trainingId={training.id} templates={training} />
                        <DeleteTrainingDialog trainingId={training.id} trainingTitle={training.title}/>
                    </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                        <div className="order-2 lg:order-1 flex flex-col gap-4 sm:gap-6">
                            <Card className="border border-amber-200 bg-white shadow-sm">
                                <CardHeader className="pb-3">
                                    <CardTitle className="text-base text-gray-900">Detail Training</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <TrainingContact contact={training.contactPerson}/>
                                    {[
                                        { icon: CalendarDays, label: "Registrasi Dibuka", value: training.regisStartDate ? formatDate(training.regisStartDate) : "Belum ada program" },
                                        { icon: Clock, label: "Registrasi Ditutup", value: training.regisEndDate ? formatDate(training.regisEndDate) : "Belum ada program" },
                                        { icon: MapPin, label: "Lokasi", value: training.location },
                                    ].map(({ icon: Icon, label, value }) => (
                                        <div key={label} className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                                            <div className="flex items-center gap-1.5 mb-1">
                                                <Icon className="w-3.5 h-3.5 text-gray-400" />
                                                <p className="text-xs text-gray-400">{label}</p>
                                            </div>
                                            <p className="text-sm font-semibold text-gray-800">{value}</p>
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>

                            <Card className="border border-gray-200 bg-white shadow-sm">
                                <CardHeader className="flex justify-between pb-3 items-center">
                                    <CardTitle className="flex items-center gap-2 text-base text-gray-900">
                                        <LayoutList className="w-4 h-4" />
                                        Program Tersedia
                                    </CardTitle>
                                    <CreateProgramDialog trainingId={training.id} trainingTitle={training.title}/>
                                </CardHeader>
                                <CardContent className="space-y-2">
                                    {training.programs.map((program) => (
                                        <div key={program.number} className="flex flex-col bg-gray-50 rounded-lg p-3 border border-gray-100 gap-1">
                                            <div className="flex flex-row gap-1">
                                                <EditProgramDialog 
                                                    trainingId={training.id} 
                                                    trainingTitle={training.title} 
                                                    programNumber={program.number} 
                                                    module={{
                                                        ...program,
                                                        regisStartDate: program.regisStartDate.toISOString(),
                                                        regisEndDate: program.regisEndDate.toISOString(),
                                                        startDate: program.startDate.toISOString(),
                                                        endDate: program.endDate.toISOString(),
                                                    }}/>
                                                <DeleteProgramDialog trainingId={training.id} trainingTitle={training.title} programNumber={program.number} programTitle={program.title}/>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <p className="text-xs font-semibold text-gray-800">{program.title}</p>
                                                <p className="text-xs font-semibold text-[#8B1A1A] shrink-0 ml-2">{formatPrice(program.price)}</p>
                                            </div>
                                            <p className="text-xs text-gray-400">
                                                Registrasi: {formatDate(program.regisStartDate)} – {formatDate(program.regisEndDate)}<br />
                                                Event: {formatDate(program.startDate)} – {formatDate(program.endDate)}
                                            </p>
                                        </div>
                                    ))}
                                    {training.programs.length === 0 && (
                                        <p className="text-xs text-gray-400 text-center py-2">Belum ada program.</p>
                                    )}
                                </CardContent>
                            </Card>

                            <Card className="border border-gray-200 bg-white shadow-sm">
                                <CardHeader className="pb-3">
                                    <CardTitle className="flex items-center gap-2 text-base text-gray-900">
                                        <Users className="w-4 h-4" />
                                        Statistik Pendaftar
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-2">
                                    {[
                                        { label: "Total", value: `${training.regisration.length} orang`, color: "text-gray-900" },
                                        { label: "Pending", value: pendingCount, color: "text-amber-600" },
                                        { label: "Verified", value: verifiedCount, color: "text-green-600" },
                                        { label: "Rejected", value: rejectedCount, color: "text-[#8B1A1A]" },
                                    ].map(({ label, value, color }, i, arr) => (
                                        <div key={label} className={`flex justify-between items-center py-2 ${i < arr.length - 1 ? "border-b border-gray-100" : ""}`}>
                                            <span className="text-sm text-gray-500">{label}</span>
                                            <span className={`text-sm font-bold ${color}`}>{value}</span>
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>
                        </div>

                        <div className="order-1 lg:order-2 lg:col-span-2 flex flex-col gap-4">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <h2 className="text-base sm:text-lg font-bold text-gray-900">Daftar Pendaftar</h2>
                                <ExportRegistrationsButton trainingId={training.id} />
                                {pendingCount > 0 && (
                                    <Badge className="bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-100 text-xs">
                                        {pendingCount} menunggu verifikasi
                                    </Badge>
                                )}
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="registrant-search" className="text-sm font-medium text-gray-700">Cari peserta</label>
                                <div className="relative">
                                    <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                    <Input id="registrant-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari nama, email, atau nomor telepon…" className="bg-white pl-9 pr-10" aria-describedby="registrant-search-result" />
                                    {search && <button type="button" aria-label="Hapus pencarian" onClick={() => setSearch("")} className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-gray-500 hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-[#8B1A1A]"><X className="h-4 w-4" /></button>}
                                </div>
                                <p id="registrant-search-result" role="status" className="text-xs text-gray-500">Menampilkan {filteredRegistrants.length} dari {sortedRegistrants.length} peserta</p>
                            </div>

                            {sortedRegistrants.length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-16 sm:py-20 text-gray-400 gap-3 bg-white border border-gray-200 rounded-xl">
                                    <Users className="w-8 h-8 opacity-30" />
                                    <p className="text-sm">Belum ada pendaftar.</p>
                                </div>
                            ) : filteredRegistrants.length === 0 ? (
                                <div className="flex flex-col items-center gap-3 rounded-xl border border-gray-200 bg-white px-5 py-12 text-center">
                                    <Search aria-hidden="true" className="h-8 w-8 text-gray-300" />
                                    <p className="text-sm text-gray-500">Tidak ada peserta yang cocok dengan pencarian.</p>
                                    <Button type="button" variant="outline" onClick={() => setSearch("")}>Hapus pencarian</Button>
                                </div>
                            ) : (
                                <div className="flex flex-col gap-3">
                                    {filteredRegistrants.map((registrant) => (
                                        <RegistrantCard
                                            key={registrant.email}
                                            registrant={registrant}
                                            trainingId={training.id}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
        </div>
    );
}
