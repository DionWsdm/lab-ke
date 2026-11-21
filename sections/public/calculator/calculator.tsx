"use client";

import { useId, useState, type ReactNode } from "react";
import { BatteryCharging, Calculator, CircuitBoard, Plus, RotateCcw, Sun, Trash2 } from "lucide-react";
import { calculateDc, calculateSolar, type Converter, type DcInput, type Load, type SolarInput } from "@/lib/calculators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const format = (value: number) => new Intl.NumberFormat("id-ID", { maximumSignificantDigits: 7 }).format(value);
const panel = "rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7";
const dcDefault: DcInput = { vin: 24, vout: 12, power: 100, frequency: 50000, voltageRipple: 1, currentRipple: 20 };
const solarDefault: SolarInput = { efficiency: 80, psh: 5, modulePower: 525, dod: 80, days: 4, voltage: 24, ah: 53, safety: 1.25, peak: 1300, contribution: 50, pln: 2200 };
const initialLoads: Load[] = [
  { id: "tv", name: "TV", quantity: 1, watts: 75, hours: 5 },
  { id: "lamp", name: "Lampu", quantity: 4, watts: 40, hours: 6 },
  { id: "fridge", name: "Kulkas", quantity: 1, watts: 400, hours: 24 },
];

function Field({ label, value, onChange, unit, min = 0, max, step = "any", hint }: {
  label: string; value: number; onChange: (value: number) => void; unit: string; min?: number; max?: number; step?: string; hint?: string;
}) {
  const id = useId();
  return <div className="min-w-0 space-y-2">
    <label htmlFor={id} className="block text-sm font-medium text-gray-700">{label}</label>
    <div className="relative">
      <Input id={id} type="number" inputMode="decimal" min={min} max={max} step={step} required value={Number.isFinite(value) ? value : ""} onChange={(event) => onChange(event.target.value === "" ? NaN : event.target.valueAsNumber)} className="h-11 bg-gray-50 pr-16" aria-describedby={hint ? `${id}-hint` : undefined} />
      <span className="pointer-events-none absolute right-3 top-3 text-xs text-gray-500">{unit}</span>
    </div>
    {hint && <p id={`${id}-hint`} className="text-xs leading-relaxed text-gray-500">{hint}</p>}
  </div>;
}

function Metric({ label, value, unit, highlight = false }: { label: string; value: number; unit: string; highlight?: boolean }) {
  return <div className={`min-w-0 rounded-xl p-4 ${highlight ? "bg-[#8B1A1A] text-white" : "border border-gray-100 bg-gray-50 text-gray-900"}`}>
    <p className={`text-xs ${highlight ? "text-red-100" : "text-gray-500"}`}>{label}</p>
    <p className="mt-2 break-words text-xl font-bold tabular-nums">{format(value)} <span className="text-xs font-medium">{unit}</span></p>
  </div>;
}

function Results({ error, children }: { error?: string; children: ReactNode }) {
  return <aside className={`${panel} self-start lg:sticky lg:top-24`}>
    <div className="mb-5 flex items-center gap-2"><Calculator className="h-5 w-5 text-[#8B1A1A]" /><h3 className="text-lg font-bold text-gray-900">Hasil perhitungan</h3></div>
    {error ? <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">{error}</p> : children}
    <p className="mt-5 text-xs leading-relaxed text-gray-500">Hasil diperbarui otomatis saat input berubah. Angka contoh dapat diganti sesuai kebutuhan Anda.</p>
  </aside>;
}

function DcCalculator() {
  const [type, setType] = useState<Converter>("buck");
  const [input, setInput] = useState(dcDefault);
  const change = (key: keyof DcInput, value: number) => setInput((previous) => ({ ...previous, [key]: value }));
  let result: ReturnType<typeof calculateDc> | undefined;
  let error: string | undefined;
  try { result = calculateDc(type, input); } catch (cause) { error = (cause as Error).message; }
  return <div className="grid items-start gap-6 lg:grid-cols-[1.2fr_1fr]">
    <section className={panel}>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-xl font-bold">Basic DC-DC</h2><p className="mt-1 text-sm text-gray-500">Estimasi komponen konverter ideal dalam CCM.</p></div><Button variant="outline" onClick={() => { setType("buck"); setInput(dcDefault); }}><RotateCcw className="h-4 w-4" /> Reset</Button></div>
      <fieldset><legend className="mb-3 text-sm font-semibold">Topologi konverter</legend><div className="mb-6 flex flex-wrap gap-2">
        {([ ["buck", "Buck"], ["boost", "Boost"], ["buck-boost", "Buck-Boost"] ] as const).map(([key, label]) => <button key={key} type="button" aria-pressed={type === key} onClick={() => { setType(key); setInput((previous) => ({ ...previous, vin: 24, vout: key === "boost" ? 48 : 12 })); }} className={`rounded-lg border px-4 py-2 text-sm font-medium ${type === key ? "border-[#8B1A1A] bg-red-50 text-[#8B1A1A]" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`}>{label}</button>)}
      </div></fieldset>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Tegangan input (Vin)" unit="V" value={input.vin} onChange={(v) => change("vin", v)} />
        <Field label="Magnitudo tegangan output" unit="V" value={input.vout} onChange={(v) => change("vout", v)} hint={type === "buck-boost" ? "Buck-Boost inverting: masukkan nilai positif; polaritas output negatif." : type === "buck" ? "Vout harus lebih kecil dari Vin." : "Vout harus lebih besar dari Vin."} />
        <Field label="Daya target (Pout = Pin)" unit="W" value={input.power} onChange={(v) => change("power", v)} />
        <Field label="Frekuensi switching (fs)" unit="Hz" value={input.frequency} onChange={(v) => change("frequency", v)} />
        <Field label="Ripple tegangan output" unit="%" max={100} value={input.voltageRipple} onChange={(v) => change("voltageRipple", v)} hint="Persentase terhadap magnitudo Vout (puncak ke puncak)." />
        <Field label="Ripple arus induktor" unit="%" max={99.99} value={input.currentRipple} onChange={(v) => change("currentRipple", v)} hint="Sesuai dokumen: persentase dari ΔIL maks = 2 × IL rata-rata, bukan dari IL rata-rata." />
      </div>
      <details className="mt-7 border-t pt-4 text-sm text-gray-600"><summary className="cursor-pointer font-semibold text-gray-900">Rumus dan asumsi</summary><div className="mt-3 space-y-2 leading-relaxed">
        <p>D = {type === "buck" ? "Vout / Vin" : type === "boost" ? "1 − Vin / Vout" : "|Vout| / (Vin + |Vout|)"}. Iout = Pout / |Vout|; Iin = Pin / Vin.</p>
        <p>IL = {type === "buck" ? "Iout" : type === "boost" ? "Iin" : "Iin + Iout"}; ΔIL = (% ripple / 100) × 2 × IL; ΔVout = (% ripple / 100) × |Vout|.</p>
        <p>L = {type === "buck" ? "(1 − D) × |Vout| / (fs × ΔIL)" : "Vin × D / (fs × ΔIL)"}.</p>
        <p>C = {type === "buck" ? "ΔIL / (8 × fs × ΔVout)" : "Iout × D / (fs × ΔVout)"}; R beban = |Vout| / Iout.</p>
        <p>Model ideal: efisiensi 100%, mengabaikan ESR, rugi sakelar, dan transien. R adalah resistansi beban, bukan resistor minimum. Pilih komponen dengan rating aktual sesuai datasheet.</p>
        <p>Rumus Boost pada dokumen dikoreksi menjadi 1 − Vin/Vout agar duty cycle step-up positif. Referensi: <a className="text-[#8B1A1A] underline" href="https://www.ti.com/lit/an/slva372d/slva372d.pdf" target="_blank" rel="noreferrer">Texas Instruments SLVA372D</a> (η = 1).</p>
      </div></details>
    </section>
    <Results error={error}>{result && <><div className="grid grid-cols-2 gap-3">
      <Metric label="Duty cycle" value={result.duty * 100} unit="%" highlight />
      <Metric label="Resistansi beban" value={result.resistance} unit="Ω" />
      <Metric label="Induktansi minimum" value={result.inductance * 1e6} unit="µH" />
      <Metric label="Kapasitansi minimum" value={result.capacitance * 1e6} unit="µF" />
      <Metric label="Arus input" value={result.iin} unit="A" /><Metric label="Arus output" value={result.iout} unit="A" />
      <Metric label="Arus induktor rata-rata" value={result.il} unit="A" /><Metric label="Arus induktor puncak" value={result.peakCurrent} unit="A" />
      <Metric label="Ripple tegangan" value={result.dv} unit="Vpp" /><Metric label="Ripple arus" value={result.di} unit="App" />
    </div>{type === "buck-boost" && <p className="mt-4 text-sm text-gray-600">Output inverting: −{format(input.vout)} V.</p>}</>}</Results>
  </div>;
}

function SolarCalculator({ mode }: { mode: "off" | "on" }) {
  const [loads, setLoads] = useState(initialLoads);
  const [input, setInput] = useState(solarDefault);
  const change = (key: keyof SolarInput, value: number) => setInput((previous) => ({ ...previous, [key]: value }));
  const updateLoad = (id: string, values: Partial<Load>) => setLoads((previous) => previous.map((load) => load.id === id ? { ...load, ...values } : load));
  let result: ReturnType<typeof calculateSolar> | undefined;
  let error: string | undefined;
  try { result = calculateSolar(mode, loads, input); } catch (cause) { error = (cause as Error).message; }
  return <div className="grid items-start gap-6 xl:grid-cols-[1.4fr_1fr]">
    <div className="min-w-0 space-y-6">
      <section className={panel}>
        <div className="mb-6 flex flex-wrap justify-between gap-3"><div><h2 className="text-xl font-bold">PLTS {mode === "off" ? "Off-Grid" : "On-Grid"}</h2><p className="mt-1 text-sm text-gray-500">{mode === "off" ? "Panel surya, baterai, SCC, dan inverter." : "Panel surya dan inverter terhubung jaringan."}</p></div><Button variant="outline" onClick={() => { setLoads(initialLoads); setInput(solarDefault); }}><RotateCcw className="h-4 w-4" /> Reset contoh</Button></div>
        <h3 className="mb-4 font-semibold">1. Identifikasi beban</h3>
        <div className="space-y-4">{loads.map((load, index) => <div key={load.id} className="rounded-xl border border-gray-200 p-4">
          <div className="mb-3 flex items-center gap-3"><label className="min-w-0 flex-1"><span className="mb-2 block text-xs font-medium text-gray-500">Beban {index + 1}</span><Input aria-label={`Nama beban ${index + 1}`} value={load.name} onChange={(e) => updateLoad(load.id, { name: e.target.value })} placeholder="Nama perangkat" /></label><Button variant="ghost" className="mt-5 shrink-0" aria-label={`Hapus beban ${index + 1}`} onClick={() => setLoads((previous) => previous.filter((item) => item.id !== load.id))}><Trash2 className="h-4 w-4" /></Button></div>
          <div className="grid gap-3 sm:grid-cols-3"><Field label="Jumlah" unit="unit" step="1" value={load.quantity} onChange={(quantity) => updateLoad(load.id, { quantity })} /><Field label="Daya satuan" unit="W" value={load.watts} onChange={(watts) => updateLoad(load.id, { watts })} /><Field label="Durasi / hari" unit="jam" max={24} value={load.hours} onChange={(hours) => updateLoad(load.id, { hours })} /></div>
          <p className="mt-3 text-xs text-gray-500">{[load.quantity, load.watts, load.hours].every(Number.isFinite) ? `${format(load.quantity * load.watts)} W · ${format(load.quantity * load.watts * load.hours)} Wh/hari` : "Lengkapi angka beban."}</p>
        </div>)}</div>
        <Button className="mt-4" variant="outline" onClick={() => setLoads((previous) => [...previous, { id: crypto.randomUUID(), name: "Beban baru", quantity: 1, watts: 10, hours: 1 }])}><Plus className="h-4 w-4" /> Tambah beban</Button>
      </section>
      <section className={panel}><h3 className="mb-5 font-semibold">2. Parameter panel surya</h3><div className="grid gap-5 sm:grid-cols-2">
        <Field label={mode === "off" ? "Efisiensi PV / faktor efektif" : "Efisiensi sistem"} unit="%" max={100} value={input.efficiency} onChange={(v) => change("efficiency", v)} hint="Masukkan 80 untuk faktor 0,8 seperti contoh dokumen." />
        <Field label="Peak Sun Hours (PSH)" unit="jam" max={24} value={input.psh} onChange={(v) => change("psh", v)} hint="Jam matahari efektif per hari sesuai lokasi." />
        <Field label="Daya per modul (Pmax)" unit="Wp" value={input.modulePower} onChange={(v) => change("modulePower", v)} />
        {mode === "on" && <Field label="Target kontribusi PLTS" unit="%" max={100} value={input.contribution} onChange={(v) => change("contribution", v)} />}
      </div><p className="mt-5 text-xs text-gray-500">PSH diisi manual. Gunakan data lokasi Anda dari <a className="text-[#8B1A1A] underline" href="https://globalsolaratlas.info/map" target="_blank" rel="noreferrer">Global Solar Atlas</a>.</p></section>
      <section className={panel}><h3 className="mb-5 font-semibold">3. {mode === "off" ? "Baterai dan inverter" : "Inverter dan daya PLN"}</h3><div className="grid gap-5 sm:grid-cols-2">
        {mode === "off" ? <>
          <Field label="Depth of Discharge (DoD)" unit="%" max={100} value={input.dod} onChange={(v) => change("dod", v)} />
          <Field label="Cadangan otonomi" unit="hari" value={input.days} onChange={(v) => change("days", v)} />
          <Field label="Tegangan baterai / bus DC" unit="V" value={input.voltage} onChange={(v) => change("voltage", v)} hint="Model mengasumsikan satu unit baterai memiliki tegangan yang sama dengan bus DC." />
          <Field label="Kapasitas per baterai" unit="Ah" value={input.ah} onChange={(v) => change("ah", v)} />
          <Field label="Peak load" unit="W" value={input.peak} onChange={(v) => change("peak", v)} hint="Daya puncak bersamaan termasuk lonjakan awal; diisi terpisah dari energi harian." />
          <Field label="Safety factor inverter" unit="×" min={1} value={input.safety} onChange={(v) => change("safety", v)} />
        </> : <><Field label="Daya kontrak PLN" unit="VA" value={input.pln} onChange={(v) => change("pln", v)} /><p className="self-center text-sm leading-relaxed text-gray-500">Faktor inverter mengikuti dokumen: 1,25 × kapasitas PV sebelum pembulatan panel.</p></>}
      </div></section>
      <details className={`${panel} text-sm text-gray-600`}><summary className="cursor-pointer font-semibold text-gray-900">Rumus dan asumsi perhitungan</summary><div className="mt-4 space-y-2 leading-relaxed">
        <p>E harian = Σ(jumlah × daya × jam). {mode === "on" && "Target energi = E harian × kontribusi / 100."} Kapasitas PV = energi {mode === "on" ? "target" : "harian"} / (PSH × efisiensi / 100).</p>
        <p>Jumlah panel = pembulatan ke atas (kapasitas PV / Pmax). Kapasitas terpasang = jumlah panel × Pmax.</p>
        {mode === "off" ? <><p>Baterai dasar = E harian / (DoD / 100). Bank baterai = baterai dasar × hari otonomi. Jumlah baterai = pembulatan ke atas (bank baterai / (V × Ah)).</p><p>Rating SCC = kapasitas PV terpasang / V baterai. Inverter = safety factor × peak load.</p><p>Model baterai setara pada tegangan bus DC, belum menentukan konfigurasi seri/paralel atau memperhitungkan efisiensi baterai dan inverter.</p></> : <><p>Inverter = kapasitas PV kebutuhan × 1,25. Perbandingan terhadap kontrak PLN memakai angka W dan VA dengan asumsi faktor daya 1, sesuai penyederhanaan dokumen.</p><p>Status hanya membandingkan kapasitas pada model ini; persetujuan sambungan dan keamanan instalasi memerlukan pemeriksaan tersendiri.</p></>}
      </div></details>
    </div>
    <Results error={error}>{result && <><div className="grid grid-cols-2 gap-3">
      <Metric label="Energi harian" value={result.energy} unit="Wh/hari" highlight /><Metric label="Energi harian" value={result.energy / 1000} unit="kWh/hari" />
      <Metric label="Daya seluruh beban" value={result.power} unit="W" /><Metric label="Target energi surya" value={result.target} unit="Wh/hari" />
      <Metric label="Kapasitas PV kebutuhan" value={result.pv} unit="Wp" /><Metric label="Jumlah panel" value={result.panels} unit="unit" highlight />
      <Metric label="PV terpasang" value={result.installed / 1000} unit="kWp" /><Metric label="Kapasitas inverter" value={result.inverter} unit="W" />
      {result.mode === "off" && <><Metric label="Baterai dasar / 1 hari" value={result.batteryBase} unit="Wh" /><Metric label="Bank baterai kebutuhan" value={result.batteryBank} unit="Wh" /><Metric label="Jumlah baterai" value={result.batteries} unit="unit" highlight /><Metric label="Rating SCC minimum" value={result.scc} unit="A" /></>}
    </div>{result.mode === "on" && <div className={`mt-4 rounded-xl border p-4 text-sm ${result.withinLimit ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-amber-200 bg-amber-50 text-amber-900"}`}><p className="font-semibold">{result.withinLimit ? "Dalam batas kapasitas model" : "Melebihi batas kapasitas model"}</p><p className="mt-1">Inverter {format(result.inverter)} W {result.withinLimit ? "≤" : ">"} kontrak {format(input.pln)} VA (asumsi faktor daya 1).</p></div>}
    <p className="mt-4 text-xs leading-relaxed text-gray-500">Panel dan baterai dibulatkan ke atas. Pilih rating komponen yang memenuhi kebutuhan hasil hitung dan spesifikasi datasheet.</p></>}</Results>
  </div>;
}

export default function CalculatorTools() {
  const [active, setActive] = useState("dc");
  const tabs = [{ id: "dc", title: "Basic DC-DC", subtitle: "Buck, Boost & Buck-Boost", icon: CircuitBoard }, { id: "off", title: "Off-Grid", subtitle: "PLTS dengan baterai", icon: BatteryCharging }, { id: "on", title: "On-Grid", subtitle: "PLTS terhubung jaringan", icon: Sun }];
  return <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <header className="mb-8 max-w-2xl"><p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#8B1A1A]">Energy Conversion Laboratory</p><h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">Photovoltaic (PV) System Calculator</h1><p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">Eksplorasi desain konverter DC-DC dan kebutuhan sistem tenaga surya. Pilih kalkulator, sesuaikan parameter, dan lihat hasil perhitungannya.</p></header>
    <div aria-label="Pilih kalkulator" className="mb-7 grid gap-3 sm:grid-cols-3">{tabs.map(({ id, title, subtitle, icon: Icon }) => <button type="button" key={id} aria-pressed={active === id} aria-controls={`calculator-${id}`} onClick={() => setActive(id)} className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${active === id ? "border-[#8B1A1A] bg-[#8B1A1A] text-white shadow-md" : "border-gray-200 bg-white text-gray-700 hover:border-[#8B1A1A]/40"}`}><Icon className="h-6 w-6 shrink-0" /><span><span className="block font-semibold">{title}</span><span className={`mt-1 block text-xs ${active === id ? "text-red-100" : "text-gray-500"}`}>{subtitle}</span></span></button>)}</div>
    <div id="calculator-dc" hidden={active !== "dc"}><DcCalculator /></div>
    <div id="calculator-off" hidden={active !== "off"}><SolarCalculator mode="off" /></div>
    <div id="calculator-on" hidden={active !== "on"}><SolarCalculator mode="on" /></div>
  </div>;
}
