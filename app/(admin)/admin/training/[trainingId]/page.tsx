"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  FlaskConical, CalendarDays, Clock, MapPin, Users,
  ChevronLeft, Loader2, Phone, GraduationCap, Building2,
  BookOpen, ExternalLink, CheckCircle2, XCircle,
  AlertTriangle, X, LayoutList,
} from "lucide-react";
import CreateProgramDialog from "@/components/dialogs/create-program-dialog";
import EditProgramDialog from "@/components/dialogs/edit-program-dialog";
import DeleteProgramDialog from "@/components/dialogs/delete-program-dialog";
import EditTrainingDialog from "@/components/dialogs/edit-training-dialog";
import DeleteTrainingDialog from "@/components/dialogs/delete-training-dialog";

type STATUS = "VERIFIED" | "PENDING" | "REJECTED";

type Program = {
  number: number;
  title: string;
  price: number;
  startDate: string;
  endDate: string;
  groupUrl: string;
};

type Registrant = {
  email: string;
  phoneNumber: string;
  fullName: string,
  faculty: string;
  major: string;
  university: string;
  ktmUrl: string;
  paymentProofUrl: string;
  isVerified: STATUS;
  createdAt: string;
  programNumber: number;
  program: Program;
  price: number;
};

type Training = {
  id: string;
  title: string;
  priceFrom: number;
  priceTo: number;
  regisStartDate: string;
  regisEndDate: string;
  location: string;
  createdAt: string;
  updatedAt: string;
  programs: Program[];
  regisration: Registrant[];
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).replace("pukul", ",");
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);
}

function StatusBadge({ status }: { status: STATUS }) {
  if (status === "VERIFIED")
    return <Badge className="bg-green-100 text-green-700 border-green-200 hover:bg-green-100">Verified</Badge>;
  if (status === "REJECTED")
    return <Badge className="bg-red-100 text-[#8B1A1A] border-red-200 hover:bg-red-100">Rejected</Badge>;
  return <Badge className="bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-100">Pending</Badge>;
}

type ModalType = "verify" | "reject";

function ConfirmModal({ type, email, loading, onConfirm, onClose }: {
  type: ModalType; email: string; loading: boolean;
  onConfirm: () => void; onClose: () => void;
}) {
  const isVerify = type === "verify";
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <Card className="relative z-10 w-full max-w-md border border-gray-200 shadow-xl bg-white" onClick={(e) => e.stopPropagation()}>
        <CardContent className="pt-6 pb-6 px-6">
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-4 h-4" />
          </button>
          <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 ${isVerify ? "bg-green-100" : "bg-red-100"}`}>
            {isVerify ? <CheckCircle2 className="w-6 h-6 text-green-600" /> : <XCircle className="w-6 h-6 text-[#8B1A1A]" />}
          </div>
          <h3 className="text-base font-bold text-gray-900 text-center mb-2">
            {isVerify ? "Konfirmasi Verifikasi" : "Konfirmasi Penolakan"}
          </h3>
          <p className="text-sm text-gray-500 text-center leading-relaxed mb-2">
            {isVerify ? "Yakin memverifikasi pendaftar ini?" : "Yakin mereject pendaftar ini?"}
          </p>
          <p className="text-sm text-gray-500 text-center leading-relaxed mb-6">
            Setelahnya, pendaftar <span className="font-semibold text-gray-800">{email}</span> akan menerima email notifikasi dan statusnya <span className="font-semibold">tidak bisa lagi diubah</span>.
          </p>
          <div className="flex items-start gap-2 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2.5 mb-5">
            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-700">Tindakan ini bersifat permanen dan tidak dapat dibatalkan.</p>
          </div>
          <div className="flex flex-col gap-2">
            {isVerify ? (
              <Button onClick={onConfirm} disabled={loading} className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold gap-2">
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                {loading ? "Memproses..." : "Yes, verify"}
              </Button>
            ) : (
              <Button onClick={onConfirm} disabled={loading} className="w-full bg-[#8B1A1A] hover:bg-[#6B1414] text-white font-semibold gap-2">
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <XCircle className="w-4 h-4" />}
                {loading ? "Memproses..." : "Yes, reject"}
              </Button>
            )}
            <Button variant="outline" onClick={onClose} disabled={loading} className="w-full border-gray-200 text-gray-600">Batal</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function RegistrantCard({ registrant, trainingId, onStatusChange }: {
  registrant: Registrant; trainingId: string;
  onStatusChange: (email: string, newStatus: STATUS) => void;
}) {
  const [modal, setModal] = useState<ModalType | null>(null);
  const [loading, setLoading] = useState(false);
  const isPending = registrant.isVerified === "PENDING";

  const handleConfirm = async () => {
    if (!modal) return;
    setLoading(true);
    try {
      const newStatus: STATUS = modal === "verify" ? "VERIFIED" : "REJECTED";
      const res = await fetch(
        `/api/admin/registration/${trainingId}?email=${encodeURIComponent(registrant.email)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: newStatus }),
          credentials: "include",
        }
      );
      if (!res.ok) throw new Error("Failed");
      onStatusChange(registrant.email, newStatus);
      setModal(null);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {modal && (
        <ConfirmModal
          type={modal}
          email={registrant.email}
          loading={loading}
          onConfirm={handleConfirm}
          onClose={() => !loading && setModal(null)}
        />
      )}

      <Card className="bg-white border border-gray-200 shadow-sm hover:border-gray-300 transition-all py-0">
        <CardContent className="pt-5 pb-4">
          {/* Status badge */}
          <div className="flex justify-end mb-1">
            <StatusBadge status={registrant.isVerified} />
          </div>

          {/* Email + Actions */}
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-[#8B1A1A]/10 flex items-center justify-center shrink-0">
                <span className="text-sm font-bold text-[#8B1A1A]">
                  {registrant.email[0].toUpperCase()}
                </span>
              </div>
              <div className="min-w-0">
                <p className="text-base-primary font-semibold">{registrant.fullName}</p>
                <p className="text-sm font-semibold text-gray-900 truncate">{registrant.email}</p>
                <p className="text-xs text-gray-400 mt-0.5">Daftar {formatDate(registrant.createdAt)}</p>
              </div>
            </div>
            {isPending && (
              <div className="flex gap-2 shrink-0">
                <Button size="sm" onClick={() => setModal("verify")} className="bg-green-600 hover:bg-green-700 text-white text-xs gap-1.5 h-8 px-3">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verify
                </Button>
                <Button size="sm" onClick={() => setModal("reject")} className="bg-[#8B1A1A] hover:bg-[#6B1414] text-white text-xs gap-1.5 h-8 px-3">
                  <XCircle className="w-3.5 h-3.5" /> Reject
                </Button>
              </div>
            )}
          </div>

          {/* Program yang didaftarkan */}
          <div className="bg-[#8B1A1A]/5 border border-[#8B1A1A]/10 rounded-lg px-3 py-2 mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <LayoutList className="w-3.5 h-3.5 text-[#8B1A1A] shrink-0" />
              <div>
                <p className="text-xs text-gray-400">Program</p>
                <p className="text-xs font-semibold text-gray-800">{registrant.program.title}</p>
              </div>
            </div>
            <p className="text-xs font-semibold text-[#8B1A1A]">
              {formatPrice(registrant.price)}
            </p>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
            <div className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-gray-400 shrink-0" />
              <span className="text-xs text-gray-600">{registrant.phoneNumber}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-gray-400 shrink-0" />
              <span className="text-xs text-gray-600 truncate">{registrant.university}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-gray-400 shrink-0" />
              <span className="text-xs text-gray-600 truncate">{registrant.faculty}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-gray-400 shrink-0" />
              <span className="text-xs text-gray-600 truncate">{registrant.major}</span>
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-2">
            <a href={registrant.ktmUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs text-[#8B1A1A] hover:underline font-medium">
              <ExternalLink className="w-3.5 h-3.5" /> Lihat KTM
            </a>
            <span className="text-gray-200">|</span>
            <a href={registrant.paymentProofUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs text-[#8B1A1A] hover:underline font-medium">
              <ExternalLink className="w-3.5 h-3.5" /> Lihat Bukti Bayar
            </a>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

export default function AdminTrainingDetailPage() {
  const { trainingId } = useParams<{ trainingId: string }>();
  const router = useRouter();
  const [training, setTraining] = useState<Training | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTraining() {
      try {
        const res = await fetch(`/api/admin/training/${trainingId}`, {
          credentials: "include",
        });
        if (!res.ok) throw new Error("Not found");
        const data = await res.json();
        setTraining(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchTraining();
  }, [trainingId]);

  const handleStatusChange = (email: string, newStatus: STATUS) => {
    setTraining((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        regisration: prev.regisration.map((r) =>
          r.email === email ? { ...r, isVerified: newStatus } : r
        ),
      };
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center gap-2 text-gray-400">
        <Loader2 className="w-5 h-5 animate-spin" />
        <span className="text-sm">Memuat data...</span>
      </div>
    );
  }

  if (!training) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 text-gray-400">
        <FlaskConical className="w-10 h-10 opacity-30" />
        <p className="text-sm">Training tidak ditemukan.</p>
        <Button variant="outline" onClick={() => router.back()} className="mt-2">Kembali</Button>
      </div>
    );
  }

  const sortedRegistrants = [...training.regisration].sort((a, b) => {
    if (a.isVerified === "PENDING" && b.isVerified !== "PENDING") return -1;
    if (a.isVerified !== "PENDING" && b.isVerified === "PENDING") return 1;
    return 0;
  });

  const pendingCount = training.regisration.filter((r) => r.isVerified === "PENDING").length;
  const verifiedCount = training.regisration.filter((r) => r.isVerified === "VERIFIED").length;
  const rejectedCount = training.regisration.filter((r) => r.isVerified === "REJECTED").length;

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

                {/* Header */}
                <div className="flex justify-between">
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
                  <div className="flex flex-col">
                    <EditTrainingDialog trainingId={trainingId} trainingTitle={training.title} trainingInput={training}/>
                    <DeleteTrainingDialog trainingId={trainingId} trainingTitle={training.title}/>
                  </div>
                </div>

                {/* Grid — mobile stack, desktop 3 col */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                    {/* Left sidebar — di mobile tampil di bawah daftar pendaftar */}
                    <div className="order-2 lg:order-1 flex flex-col gap-4 sm:gap-6">
                        {/* Detail Training */}
                        <Card className="border border-amber-200 bg-white shadow-sm">
                            <CardHeader className="pb-3">
                                <CardTitle className="text-base text-gray-900">Detail Training</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                {[
                                    { icon: CalendarDays, label: "Registrasi Dibuka", value: formatDate(training.regisStartDate) },
                                    { icon: Clock, label: "Registrasi Ditutup", value: formatDate(training.regisEndDate) },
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

                        {/* Program Tersedia */}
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
                                          <EditProgramDialog trainingId={trainingId} trainingTitle={training.title} programNumber={program.number} module={program}/>
                                          <DeleteProgramDialog trainingId={trainingId} trainingTitle={training.title} programNumber={program.number} programTitle={program.title}/>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <p className="text-xs font-semibold text-gray-800">{program.title}</p>
                                            <p className="text-xs font-semibold text-[#8B1A1A] shrink-0 ml-2">{formatPrice(program.price)}</p>
                                        </div>
                                        <p className="text-xs text-gray-400">
                                            {formatDate(program.startDate)} – {formatDate(program.endDate)}
                                        </p>
                                    </div>
                                ))}
                                {training.programs.length === 0 && (
                                    <p className="text-xs text-gray-400 text-center py-2">Belum ada program.</p>
                                )}
                            </CardContent>
                        </Card>

                        {/* Statistik */}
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

                    {/* Right — daftar pendaftar */}
                    <div className="order-1 lg:order-2 lg:col-span-2 flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-base sm:text-lg font-bold text-gray-900">Daftar Pendaftar</h2>
                            {pendingCount > 0 && (
                                <Badge className="bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-100 text-xs">
                                    {pendingCount} menunggu verifikasi
                                </Badge>
                            )}
                        </div>

                        {sortedRegistrants.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-16 sm:py-20 text-gray-400 gap-3 bg-white border border-gray-200 rounded-xl">
                                <Users className="w-8 h-8 opacity-30" />
                                <p className="text-sm">Belum ada pendaftar.</p>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-3">
                                {sortedRegistrants.map((registrant) => (
                                    <RegistrantCard
                                        key={registrant.email}
                                        registrant={registrant}
                                        trainingId={trainingId}
                                        onStatusChange={handleStatusChange}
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