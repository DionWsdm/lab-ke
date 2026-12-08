"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Training } from "@/interfaces/interface";
import { Badge, CalendarDays, ChevronRight, Clock, FlaskConical, MapPin, Search, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

function formatDate(date: Date) {
  return date.toLocaleDateString("id-ID", {
    timeZone: "Asia/Jakarta",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function Trainings({ trainings } : { trainings: Training[] })
{
    const router = useRouter();
    const [search, setSearch] = useState("");

    const filtered = trainings.filter((t) =>
        t.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            <div className="relative mb-6 mt-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
                placeholder="Cari training..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 bg-white border-gray-200 focus:border-[#C0392B] focus:ring-[#C0392B]/10"
            />
            </div>
    
            {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 text-gray-400 gap-3">
                    <FlaskConical className="w-10 h-10 opacity-30" />
                    <p className="text-sm">Tidak ada training ditemukan.</p>
                </div>
                ) : (
                <div className="flex flex-col gap-4">
                    {filtered.map((training) => (
                    <Card
                        key={training.id}
                        onClick={() => router.push(`/admin/training/${training.id}`)}
                        className="bg-white border border-gray-200 shadow-sm hover:border-[#C0392B]/40 hover:shadow-md transition-all cursor-pointer group"
                    >
                        <CardHeader className="pb-3">
                        <div className="flex items-start justify-between gap-4">
                            <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-[#8B1A1A]/10 flex items-center justify-center shrink-0">
                                <FlaskConical className="w-5 h-5 text-[#8B1A1A]" />
                            </div>
                            <div>
                                <CardTitle className="text-base text-gray-900 group-hover:text-[#8B1A1A] transition-colors">
                                {training.title}
                                </CardTitle>
                                <div className="flex gap-5">
                                    <div className="flex items-center gap-1">
                                        <MapPin className="size-3"/>
                                        <p className="text-sm text-text-primary">{training.location}</p>
                                    </div>
                                </div>
                            </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                            {training.pendingRegistrants > 0 && (
                                <Badge className="bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-100 text-xs">
                                    {training.pendingRegistrants} pending
                                </Badge>
                            )}
                            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#C0392B] transition-colors" />
                            </div>
                        </div>
                        </CardHeader>

                        <CardContent>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">

                            <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                            <div className="flex items-center gap-1.5 mb-1">
                                <CalendarDays className="w-3.5 h-3.5 text-gray-400" />
                                <p className="text-xs text-gray-400">Registrasi Dibuka</p>
                            </div>
                            <p className="text-xs font-semibold text-gray-800">
                                {training.regisStartDate ? formatDate(training.regisStartDate) : "Belum ada program"}
                            </p>
                            </div>


                            <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                            <div className="flex items-center gap-1.5 mb-1">
                                <Clock className="w-3.5 h-3.5 text-gray-400" />
                                <p className="text-xs text-gray-400">Registrasi Ditutup</p>
                            </div>
                            <p className="text-xs font-semibold text-gray-800">
                                {training.regisEndDate ? formatDate(training.regisEndDate) : "Belum ada program"}
                            </p>
                            </div>

                            <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                            <div className="flex items-center gap-1.5 mb-1">
                                <Users className="w-3.5 h-3.5 text-gray-400" />
                                <p className="text-xs text-gray-400">Pendaftar</p>
                            </div>
                            <p className="text-xs font-semibold text-gray-800">
                                {training.totalRegistrants} orang
                            </p>
                            </div>
                        </div>
                        </CardContent>
                    </Card>
                    ))}
                </div>
                )}
        </>
    );
}
