import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Registrant, REGISTRATION_STATUS } from "@/interfaces/interface";
import { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { AlertTriangle, BookOpen, Building2, CheckCircle2, ExternalLink, GraduationCap, LayoutList, Loader2, Phone, X, XCircle } from "lucide-react";
import { Button } from "./ui/button";
import { formatDate } from "@/utils/util";

function StatusBadge({ status }: { status: REGISTRATION_STATUS }) {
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


export function RegistrantCard({ registrant, trainingId }: {
  registrant: Registrant; trainingId: string;
}) {
  const router = useRouter();
  const [localStatus, setCurrentStatus] = useState<REGISTRATION_STATUS | null>(null);
  const currentStatus = registrant.isVerified === "PENDING" ? (localStatus ?? "PENDING") : registrant.isVerified;
  const [modal, setModal] = useState<ModalType | null>(null);
  const [loading, setLoading] = useState(false);
  const isPending = currentStatus === "PENDING";

  const handleConfirm = async () => {
    if (!modal) return;
    setLoading(true);
    const toastId = toast.loading(modal === "verify" ? "Mengirim email verifikasi" : "Mengirim email penolakan");
    try {
      const newStatus: REGISTRATION_STATUS = modal === "verify" ? "VERIFIED" : "REJECTED";
      const res = await fetch(
        `/api/admin/registration/${trainingId}?email=${encodeURIComponent(registrant.email)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: newStatus }),
          credentials: "include",
        }
      );
      if (!res.ok) {
        const result = await res.json().catch(() => null);
        throw new Error(result?.error || "Permintaan tidak dapat diproses.");
      }
      setCurrentStatus(newStatus);
      toast.success(newStatus === "VERIFIED" ? "Berhasil memverifikasi" : "Berhasil menolak", { id: toastId });
      setModal(null);
      router.refresh();
    } catch (err) {
      console.error(err);
      toast.error("Gagal mengirim email", { id: toastId, description: err instanceof Error ? err.message : undefined });
      router.refresh();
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
            <StatusBadge status={currentStatus} />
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
              {registrant.price}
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
