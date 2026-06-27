"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  FlaskConical,
  Search,
  Users,
  Clock,
  CalendarDays,
  ChevronRight,
  Loader2,
  MapPin,
} from "lucide-react";
import { useRouter } from "next/navigation";

type Training = {
  id: string;
  title: string;
  price: number;
  startDate: string;
  eventDuration: number;
  regisStartDate: string;
  regisDuration: number;
  totalRegistrants: number;
  pendingRegistrants: number;
  location: string,
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);
}

export default function Training() {

  const router = useRouter();
  const [trainings, setTrainings] = useState<Training[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchTrainings() {
      try {
        const res = await fetch("/api/admin/training", {
          credentials: "include",
        });
        const data = await res.json();
        setTrainings(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchTrainings();
  }, []);

  const filtered = trainings.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Training Management</h1>
            <p className="text-gray-500 mt-1 text-sm">
              Kelola seluruh program training dan pantau status pendaftar.
            </p>
          </div>

          {/* Stats Summary */}
          <div className="flex gap-3">
            <div className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-center shadow-sm min-w-22.5">
              <p className="text-2xl font-bold text-gray-900">{trainings.length}</p>
              <p className="text-xs text-gray-400 mt-0.5">Total Training</p>
            </div>
            <div className="bg-white border border-amber-200 rounded-xl px-4 py-3 text-center shadow-sm min-w-22.5">
              <p className="text-2xl font-bold text-[#8B1A1A]">
                {trainings.reduce((acc, t) => acc + t.pendingRegistrants, 0)}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">Pending</p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Cari training..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-white border-gray-200 focus:border-[#C0392B] focus:ring-[#C0392B]/10"
          />
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex items-center justify-center py-24 text-gray-400 gap-2">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span className="text-sm">Memuat data...</span>
          </div>
        ) : filtered.length === 0 ? (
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
                            <p className="text-sm font-semibold text-[#C0392B] mt-0.5">
                                {formatPrice(training.price)}
                            </p>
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
                    {/* Tanggal Mulai */}
                    <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                      <div className="flex items-center gap-1.5 mb-1">
                        <CalendarDays className="w-3.5 h-3.5 text-gray-400" />
                        <p className="text-xs text-gray-400">Mulai</p>
                      </div>
                      <p className="text-xs font-semibold text-gray-800">
                        {formatDate(training.startDate)}
                      </p>
                    </div>

                    {/* Durasi Event */}
                    <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                      <div className="flex items-center gap-1.5 mb-1">
                        <Clock className="w-3.5 h-3.5 text-gray-400" />
                        <p className="text-xs text-gray-400">Durasi</p>
                      </div>
                      <p className="text-xs font-semibold text-gray-800">
                        {training.eventDuration} hari
                      </p>
                    </div>

                    {/* Registrasi Dibuka */}
                    <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                      <div className="flex items-center gap-1.5 mb-1">
                        <CalendarDays className="w-3.5 h-3.5 text-gray-400" />
                        <p className="text-xs text-gray-400">Regis Dibuka</p>
                      </div>
                      <p className="text-xs font-semibold text-gray-800">
                        {formatDate(training.regisStartDate)}
                      </p>
                    </div>

                    {/* Total Pendaftar */}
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
      </div>
    </div>
  );
}