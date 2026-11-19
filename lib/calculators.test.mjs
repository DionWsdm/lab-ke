import { test } from "node:test";
import assert from "node:assert/strict";
import { calculateDc, calculateSolar, calculateLoads } from "./calculators.ts";

const loads = [
  { id: "tv", name: "TV", quantity: 1, watts: 75, hours: 5 },
  { id: "lamp", name: "Lampu", quantity: 4, watts: 40, hours: 6 },
  { id: "fridge", name: "Kulkas", quantity: 1, watts: 400, hours: 24 },
];
const solar = { efficiency: 80, psh: 5, modulePower: 525, dod: 80, days: 4, voltage: 24, ah: 53, safety: 1.25, peak: 1300, contribution: 50, pln: 2200 };
const dc = { vin: 24, vout: 12, power: 100, frequency: 50000, voltageRipple: 1, currentRipple: 20 };
function close(actual, expected) { assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} != ${expected}`); }

test("Off-Grid matches cached workbook outputs, including rounded component counts", () => {
  const r = calculateSolar("off", loads, solar);
  for (const [key, value] of Object.entries({ energy: 10935, pv: 2733.75, panels: 6, installed: 3150, batteryBase: 13668.75, batteries: 43, scc: 131.25, inverter: 1625 })) close(r[key], value);
});
test("On-Grid uses target energy and unrounded PV for inverter; comparison includes equality", () => {
  const r = calculateSolar("on", loads, solar);
  close(r.target, 5467.5); close(r.pv, 1366.875); close(r.inverter, 1708.59375);
  assert.equal(r.panels, 3); assert.equal(r.withinLimit, true);
  assert.equal(calculateSolar("on", loads, { ...solar, pln: r.inverter }).withinLimit, true);
  assert.equal(calculateSolar("on", loads, { ...solar, pln: r.inverter - 1 }).withinLimit, false);
});
test("DC ideal buck, boost and inverting buck-boost give positive L/C and expected duty", () => {
  const buck = calculateDc("buck", dc);
  close(buck.duty, 0.5); close(buck.resistance, 1.44); close(buck.inductance, 0.000036); close(buck.capacitance, 0.00006944444444444444);
  const boost = calculateDc("boost", { ...dc, vin: 12, vout: 24 });
  close(boost.duty, 0.5); close(boost.inductance, 0.000036); close(boost.capacitance, 0.00017361111111111112);
  const bb = calculateDc("buck-boost", dc);
  close(bb.duty, 1 / 3); close(bb.il, 12.5); close(bb.inductance, 0.000032);
  assert.ok(bb.capacitance > 0);
});
test("Load edits change totals; exact panel multiple does not round to an extra panel", () => {
  const r = calculateSolar("off", [{ ...loads[0], watts: 420, hours: 5 }], solar);
  close(r.pv, 525); assert.equal(r.panels, 1);
  close(calculateLoads([{ ...loads[0], quantity: 2 }]).energy, 750);
});
test("Invalid, blank, non-finite and physically inconsistent inputs fail visibly", () => {
  for (const value of [0, -1, NaN, Infinity]) assert.throws(() => calculateDc("buck", { ...dc, frequency: value }));
  assert.throws(() => calculateDc("boost", dc));
  assert.throws(() => calculateDc("buck", { ...dc, vout: 24 }));
  assert.throws(() => calculateDc("buck", { ...dc, currentRipple: 100 }));
  assert.throws(() => calculateSolar("off", loads, { ...solar, dod: 0 }));
  assert.throws(() => calculateSolar("on", loads, { ...solar, contribution: 101 }));
  assert.throws(() => calculateLoads([]));
  assert.throws(() => calculateLoads([{ ...loads[0], hours: 25 }]));
  assert.throws(() => calculateLoads([{ ...loads[0], quantity: 1.5 }]));
  assert.throws(() => calculateLoads([{ ...loads[0], name: " " }]));
});
