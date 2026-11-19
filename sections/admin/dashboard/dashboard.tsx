import Link from "next/link";
import { ArrowUpRight, ArrowRight, BookOpen, CalendarDays, CheckCircle2, Clock3, ImageIcon, MapPin, Newspaper, Trophy, Users } from "lucide-react";
import CreateTrainingDialog from "@/components/dialogs/create-training-dialog";
import type { DashboardData } from "@/services/dashboard.service";

const date = (value: Date, withTime = false) => value.toLocaleDateString("id-ID", {
  timeZone: "Asia/Jakarta", day: "numeric", month: "short", year: "numeric",
  ...(withTime ? { hour: "2-digit", minute: "2-digit" } as const : {}),
});
const count = (value: number) => value.toLocaleString("id-ID");
const panel = "overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm";

export default function Dashboard({ data }: { data: DashboardData }) {
  const stats = [
    { label: "Menunggu verifikasi", value: data.pendingCount, detail: "Pendaftaran yang perlu diperiksa", icon: Clock3, accent: "bg-amber-50 text-amber-700" },
    { label: "Registrasi dibuka", value: data.openTrainingCount, detail: `Dari ${count(data.trainingCount)} training yang dibuat`, icon: CalendarDays, accent: "bg-blue-50 text-blue-700" },
    { label: "Total pendaftaran", value: data.registrationCount, detail: "Seluruh training dan status", icon: Users, accent: "bg-violet-50 text-violet-700" },
    { label: "Terverifikasi", value: data.verifiedCount, detail: "Pendaftaran yang telah disetujui", icon: CheckCircle2, accent: "bg-emerald-50 text-emerald-700" },
  ];
  const contents = [
    { label: "Artikel", value: data.articleCount, icon: Newspaper, href: "/admin/article" },
    { label: "Riset", value: data.researchCount, icon: BookOpen, href: "/admin/research" },
    { label: "Anggota tim", value: data.staffCount, icon: Users, href: "/admin/team" },
    { label: "Galeri", value: data.galleryCount, icon: ImageIcon, href: "/admin/gallery" },
    { label: "Prestasi", value: data.achievementCount, icon: Trophy, href: "/admin/achievement" },
  ];

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-10 lg:px-10">
      <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#8B1A1A]">EECL · Admin</p>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">Dashboard</h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-500">Kelola training, tinjau pendaftaran, dan perbarui konten laboratorium dari satu tempat.</p>
        </div>
        <div className="shrink-0"><CreateTrainingDialog /></div>
      </header>

      <section aria-label="Ringkasan training" className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, detail, icon: Icon, accent }) => (
          <Link key={label} href="/admin/training" className={`${panel} group p-5 transition hover:border-[#8B1A1A]/30 hover:shadow-md`}>
            <div className="flex items-center justify-between gap-2">
              <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${accent}`}><Icon className="h-5 w-5" /></span>
              <ArrowUpRight className="h-4 w-4 text-gray-300 group-hover:text-[#8B1A1A]" />
            </div>
            <p className="mt-4 text-3xl font-bold tabular-nums text-gray-900">{count(value)}</p>
            <h2 className="mt-1 text-sm font-semibold text-gray-800">{label}</h2>
            <p className="mt-1 text-xs leading-relaxed text-gray-500">{detail}</p>
          </Link>
        ))}
      </section>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-5">
        <section className={`${panel} xl:col-span-3`}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-5 sm:p-6">
            <div><h2 className="text-base font-bold text-gray-900">Perlu ditinjau</h2><p className="mt-1 text-xs text-gray-500">Lima pendaftaran terlama yang menunggu verifikasi.</p></div>
            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">{count(data.pendingCount)} pending</span>
          </div>
          {data.pending.length ? (
            <ul className="divide-y divide-gray-100">
              {data.pending.map((registration) => (
                <li key={`${registration.trainingId}-${registration.email}`}>
                  <Link href={`/admin/training/${registration.trainingId}`} className="group flex items-center gap-3 p-5 transition hover:bg-gray-50 sm:px-6">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#8B1A1A]/5 text-sm font-bold text-[#8B1A1A]">{registration.fullName.trim().slice(0, 1).toUpperCase() || "?"}</div>
                    <div className="min-w-0 flex-1">
                      <p className="break-words text-sm font-semibold text-gray-900">{registration.fullName}</p>
                      <p className="mt-1 break-words text-xs text-gray-500">{registration.training.title} · {registration.program.title}</p>
                      <p className="mt-1 text-xs text-gray-400">Masuk {date(registration.createdAt, true)} WIB</p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-gray-300 group-hover:text-[#8B1A1A]" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-center px-6 py-14 text-center">
              <CheckCircle2 className="mb-3 h-9 w-9 text-emerald-600" />
              <p className="text-sm font-semibold text-gray-800">Tidak ada pendaftaran tertunda</p>
              <p className="mt-2 text-xs text-gray-500">Pendaftaran baru yang menunggu verifikasi akan muncul di sini.</p>
            </div>
          )}
          <Link href="/admin/training" className="flex items-center justify-center gap-2 border-t border-gray-100 p-4 text-sm font-semibold text-[#8B1A1A] hover:bg-red-50/50">Kelola pendaftaran <ArrowRight className="h-4 w-4" /></Link>
        </section>

        <section className={`${panel} xl:col-span-2`}>
          <div className="border-b border-gray-100 p-5 sm:p-6"><h2 className="text-base font-bold text-gray-900">Jadwal program</h2><p className="mt-1 text-xs text-gray-500">Berlangsung atau akan datang · WIB</p></div>
          {data.upcoming.length ? (
            <ul className="divide-y divide-gray-100">
              {data.upcoming.map((program) => (
                <li key={`${program.trainingId}-${program.number}`}>
                  <Link href={`/admin/training/${program.trainingId}`} className="block p-5 transition hover:bg-gray-50 sm:px-6">
                    <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-medium text-[#8B1A1A]">
                      <CalendarDays className="h-4 w-4 shrink-0" /><span>{date(program.startDate)}</span>
                      {program.startDate <= data.now && <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] text-emerald-700">Berlangsung</span>}
                    </div>
                    <p className="break-words text-sm font-semibold text-gray-900">{program.title}</p>
                    <p className="mt-1 break-words text-xs text-gray-500">{program.training.title}</p>
                    <p className="mt-2 text-xs text-gray-500">{date(program.startDate, true)} – {date(program.endDate, true)}</p>
                    <p className="mt-2 flex items-center gap-1 text-xs text-gray-400"><MapPin className="h-3 w-3 shrink-0" />{program.training.location}</p>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-6 py-14 text-center">
              <CalendarDays className="mx-auto mb-3 h-9 w-9 text-gray-300" />
              <p className="text-sm font-semibold text-gray-800">Belum ada jadwal program</p>
              <p className="mt-2 text-xs leading-relaxed text-gray-500">Tambahkan program pada training untuk menampilkan jadwal di sini.</p>
              <Link href="/admin/training" className="mt-4 inline-block text-sm font-semibold text-[#8B1A1A] hover:underline">Buka training</Link>
            </div>
          )}
        </section>
      </div>

      <section className={`${panel} p-5 sm:p-6`}>
        <h2 className="text-base font-bold text-gray-900">Konten laboratorium</h2>
        <p className="mt-1 text-xs text-gray-500">Jumlah konten tersimpan. Pilih kategori untuk mengelolanya.</p>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {contents.map(({ label, value, icon: Icon, href }) => (
            <Link key={label} href={href} className="group flex items-center gap-3 rounded-lg border border-gray-100 bg-gray-50/70 p-4 transition hover:border-[#8B1A1A]/20 hover:bg-red-50/30">
              <Icon className="h-5 w-5 shrink-0 text-gray-400 group-hover:text-[#8B1A1A]" />
              <div className="flex-1"><p className="text-xl font-bold tabular-nums text-gray-900">{count(value)}</p><p className="text-xs text-gray-500">{label}</p></div>
              <ArrowUpRight className="h-3 w-3 text-gray-400" />
            </Link>
          ))}
        </div>
      </section>
      <p className="text-xs text-gray-400">Data dimuat pada {date(data.now, true)} WIB. Muat ulang halaman untuk memperbarui ringkasan.</p>
    </div>
  );
}
