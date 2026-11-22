import { AlertTriangle } from "lucide-react";
export default function RegistrationWarning() {
  return <div className="flex gap-3 rounded-xl border-2 border-amber-300 bg-amber-50 p-4 text-amber-950" role="note">
    <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0" />
    <div><p className="font-bold">Satu email hanya untuk satu pendaftaran per training</p><p className="mt-2 text-sm leading-relaxed">Email yang sudah terdaftar tidak dapat digunakan lagi untuk training yang sama, termasuk untuk paket/program berbeda dan semua status pendaftaran. Gunakan email berbeda untuk pendaftaran tambahan. Pastikan email Anda belum terdaftar sebelum melakukan pembayaran.</p><p className="mt-3 border-t border-amber-200 pt-3 text-sm leading-relaxed"><strong>Tautan training dikirim setelah verifikasi.</strong> Email registrasi diterima hanya mengonfirmasi bahwa pendaftaran Anda sudah masuk. Daftar tautan training akan dikirim melalui email registrasi terverifikasi setelah admin menyetujui pendaftaran.</p></div>
  </div>;
}
