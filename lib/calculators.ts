// Sources: supplied Basic DC-DC / Off Grid / On Grid PDFs and Off-Grid workbook.
// Boost duty typo corrected against TI SLVA372D, equation 1 (ideal eta = 1).
export type Converter = "buck" | "boost" | "buck-boost";
export type Load = { id: string; name: string; quantity: number; watts: number; hours: number };
export type DcInput = { vin: number; vout: number; power: number; frequency: number; voltageRipple: number; currentRipple: number };
export type SolarInput = { efficiency: number; psh: number; modulePower: number; dod: number; days: number; voltage: number; ah: number; safety: number; peak: number; contribution: number; pln: number };

function positive(values: Record<string, number>) {
  for (const [label, value] of Object.entries(values)) {
    if (!Number.isFinite(value) || value <= 0) throw new Error(`${label} harus berupa angka lebih dari 0.`);
  }
}
function percent(label: string, value: number, max = 100) {
  positive({ [label]: value });
  if (value > max) throw new Error(`${label} tidak boleh melebihi ${max}%.`);
}
function finite<T extends Record<string, number>>(result: T): T {
  if (Object.values(result).some((value) => !Number.isFinite(value))) throw new Error("Hasil di luar rentang perhitungan. Periksa besaran input.");
  return result;
}

export function calculateDc(type: Converter, input: DcInput) {
  const { vin, vout, power, frequency, voltageRipple, currentRipple } = input;
  positive({ Vin: vin, Vout: vout, Daya: power, Frekuensi: frequency });
  percent("Ripple tegangan", voltageRipple);
  percent("Ripple arus terhadap batas maksimum", currentRipple);
  if (currentRipple >= 100) throw new Error("Ripple arus harus kurang dari 100% batas maksimum agar tetap dalam CCM.");
  if (type === "buck" && vout >= vin) throw new Error("Buck memerlukan Vout lebih kecil dari Vin.");
  if (type === "boost" && vout <= vin) throw new Error("Boost memerlukan Vout lebih besar dari Vin.");
  const duty = type === "buck" ? vout / vin : type === "boost" ? 1 - vin / vout : vout / (vin + vout);
  const iout = power / vout;
  const iin = power / vin;
  const il = type === "buck" ? iout : type === "boost" ? iin : iin + iout;
  const rippleMax = 2 * il;
  const di = currentRipple / 100 * rippleMax;
  const dv = voltageRipple / 100 * vout;
  const inductance = (type === "buck" ? (1 - duty) * vout : vin * duty) / (frequency * di);
  const capacitance = type === "buck" ? di / (8 * frequency * dv) : iout * duty / (frequency * dv);
  return finite({ duty, iout, iin, il, rippleMax, di, dv, inductance, capacitance, resistance: vout / iout, peakCurrent: il + di / 2 });
}

export function calculateLoads(loads: Load[]) {
  if (!loads.length) throw new Error("Tambahkan minimal satu beban.");
  let energy = 0;
  let power = 0;
  loads.forEach((load, index) => {
    if (!load.name.trim()) throw new Error(`Isi nama beban ke-${index + 1}.`);
    positive({ [`Jumlah beban ke-${index + 1}`]: load.quantity, [`Daya beban ke-${index + 1}`]: load.watts, [`Durasi beban ke-${index + 1}`]: load.hours });
    if (!Number.isInteger(load.quantity)) throw new Error("Jumlah perangkat harus bilangan bulat.");
    if (load.hours > 24) throw new Error("Durasi penggunaan maksimal 24 jam per hari.");
    power += load.quantity * load.watts;
    energy += load.quantity * load.watts * load.hours;
  });
  return finite({ energy, power });
}

export function calculateSolar(mode: "off" | "on", loads: Load[], input: SolarInput) {
  const { energy, power } = calculateLoads(loads);
  percent("Efisiensi", input.efficiency);
  positive({ PSH: input.psh, "Daya modul": input.modulePower });
  if (input.psh > 24) throw new Error("PSH maksimal 24 jam per hari.");
  if (mode === "on") percent("Target kontribusi", input.contribution);
  const target = mode === "on" ? energy * input.contribution / 100 : energy;
  const pv = target / (input.efficiency / 100 * input.psh);
  const panels = Math.ceil(pv / input.modulePower);
  const installed = panels * input.modulePower;
  if (mode === "on") {
    positive({ "Daya kontrak PLN": input.pln });
    return { ...finite({ energy, power, target, pv, panels, installed, inverter: pv * 1.25 }), mode: "on" as const, withinLimit: pv * 1.25 <= input.pln };
  }
  percent("DoD", input.dod);
  positive({ Otonomi: input.days, "Tegangan baterai": input.voltage, "Kapasitas Ah": input.ah, "Peak load": input.peak, "Safety factor": input.safety });
  if (input.safety < 1) throw new Error("Safety factor minimal 1.");
  const batteryBase = energy / (input.dod / 100);
  const batteryBank = batteryBase * input.days;
  const batteries = Math.ceil(batteryBank / (input.voltage * input.ah));
  return { ...finite({ energy, power, target, pv, panels, installed, batteryBase, batteryBank, batteries, scc: installed / input.voltage, inverter: input.safety * input.peak }), mode: "off" as const };
}
