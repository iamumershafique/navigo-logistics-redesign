export const IMG = (p: string) => `${import.meta.env.BASE_URL}images/${p}`;
export const WHATSAPP = 'https://wa.me/923155073543';

export type ServiceKey = 'removals' | 'deliveries' | 'pallets' | 'storage' | 'events';

export const VANS = [
  { id: 'medium', name: 'Medium Van', vol: '6 m³', payload: '1,000 kg', rate: 55, mile: 1.5, min: 2, callout: 55, fit: 'Studio flat, small office deliveries', len: 0.62 },
  { id: 'lwb', name: 'Long Wheelbase', vol: '11 m³', payload: '1,200 kg', rate: 65, mile: 1.75, min: 3, callout: 65, fit: '1 to 2 bed flat, event kit', len: 0.8 },
  { id: 'luton', name: 'Luton + Tail-Lift', vol: '19 m³', payload: '1,000 kg', rate: 75, mile: 2.0, min: 3, callout: 85, fit: '2 to 3 bed house, office furniture', len: 1 },
  { id: 'truck', name: '7.5 Tonne Truck', vol: '38 m³', payload: '2,500 kg', rate: 95, mile: 2.6, min: 4, callout: 120, fit: 'Larger house moves, commercial runs', len: 1.25 },
] as const;
export type Van = (typeof VANS)[number];

// Approximate centroid grid (miles) of UK postcode areas
const AREAS: Record<string, [number, number]> = {
  LS: [0, 0], M: [-38, -8], L: [-70, -12], B: [-40, -95], E: [55, -170], EC: [50, -170], WC: [48, -170], N: [48, -165], NW: [44, -167], SE: [52, -174], SW: [45, -176], W: [42, -171],
  G: [-120, 180], EH: [-55, 175], AB: [-30, 290], DD: [-45, 225], CF: [-110, -150], SA: [-150, -140], NP: [-100, -140], BS: [-85, -150], BA: [-75, -160], OX: [-15, -135], CB: [55, -105],
  NG: [10, -55], S: [5, -30], SH: [5, -30], NE: [-15, 85], YO: [20, 15], HU: [45, -5], BD: [-10, 2], HX: [-15, -3], LE: [0, -75], CV: [-25, -95], BN: [40, -210], PO: [-10, -205], SO: [-25, -200],
  EX: [-130, -205], PL: [-160, -220], NR: [100, -85], IP: [90, -120], RG: [-10, -165], MK: [5, -125], CH: [-75, -30], ST: [-35, -55], DE: [-10, -55], PR: [-55, 20], CA: [-60, 100], IV: [-80, 320],
};
export function area(pc: string) {
  const m = pc.trim().toUpperCase().match(/^([A-Z]{1,2})/);
  return m ? m[1] : '';
}
export function validPostcode(pc: string) {
  return /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i.test(pc.trim()) || /^[A-Z]{1,2}\d[A-Z\d]?$/i.test(pc.trim());
}
export function estimateMiles(a: string, b: string) {
  const A = AREAS[area(a)], B = AREAS[area(b)];
  if (A && B) {
    const d = Math.hypot(A[0] - B[0], A[1] - B[1]) * 1.22;
    return Math.max(4, Math.round(d === 0 ? 6 + (a.length + b.length) % 7 : d));
  }
  let h = 0;
  for (const c of (a + b).toUpperCase()) h = (h * 31 + c.charCodeAt(0)) % 997;
  return 18 + (h % 160);
}

export interface QuoteInput {
  service: ServiceKey;
  from: string; to: string;
  vanId: Van['id'];
  helpers: number;
  stairs: boolean; packing: boolean; weekend: boolean;
  size: number; // removals: bedrooms index; pallets: index; storage: weeks
  palletTier: number; storageUnit: number; timedWindow: boolean;
}
export interface Line { label: string; detail: string; amount: number }
export const SIZES = ['Studio', '1 bed', '2 bed', '3 bed', '4+ bed'];
export const PALLETS = [{ n: 'Quarter', p: 49 }, { n: 'Half', p: 69 }, { n: 'Full', p: 89 }];
export const PALLET_TIERS = [{ n: 'Economy', m: 1, d: '2–3 days' }, { n: 'Next day', m: 1.28, d: 'Next working day' }, { n: 'Timed', m: 1.62, d: 'AM / 2-hr slot' }];
export const UNITS = [{ n: 'Locker', v: '35 ft³', w: 14.5 }, { n: 'Room', v: '150 ft³', w: 27.5 }, { n: 'Flat', v: '350 ft³', w: 46.75 }, { n: 'House', v: '700 ft³', w: 78.25 }];

export function quote(q: QuoteInput) {
  const van = VANS.find((v) => v.id === q.vanId)!;
  const miles = estimateMiles(q.from, q.to);
  const lines: Line[] = [];
  const drive = miles / 32;
  if (q.service === 'pallets') {
    const p = PALLETS[q.size] ?? PALLETS[0];
    const t = PALLET_TIERS[q.palletTier];
    lines.push({ label: `${p.n} pallet`, detail: `${t.n} service · ${t.d}`, amount: p.p * t.m });
    lines.push({ label: 'Trunking distance', detail: `${miles} mi at £0.42/mi`, amount: miles * 0.42 });
    if (q.weekend) lines.push({ label: 'Weekend delivery', detail: 'Saturday / Sunday drop', amount: 35 });
  } else if (q.service === 'storage') {
    const u = UNITS[q.storageUnit];
    const weeks = Math.max(1, q.size);
    lines.push({ label: `${u.n} storage · ${u.v}`, detail: `${weeks} weeks at £${u.w.toFixed(2)}/wk`, amount: u.w * weeks });
    const hrs = Math.max(van.min, 1.5 + drive);
    lines.push({ label: `Collection · ${van.name}`, detail: `${hrs.toFixed(1)} hr at £${van.rate}/hr`, amount: hrs * van.rate });
    lines.push({ label: 'Mileage to depot', detail: `${miles} mi at £${van.mile.toFixed(2)}/mi`, amount: miles * van.mile });
    if (q.packing) lines.push({ label: 'Packing kit', detail: 'Boxes, tape, wrap, covers', amount: 89 });
  } else {
    const load = q.service === 'removals' ? 1.5 + q.size * 0.9 : q.service === 'events' ? 2.5 : 1;
    const hrs = Math.max(van.min, Math.round((load + drive) * 2) / 2);
    lines.push({ label: 'Call-out', detail: van.name, amount: van.callout });
    lines.push({ label: 'Van + driver', detail: `${hrs} hr at £${van.rate}/hr`, amount: hrs * van.rate });
    lines.push({ label: 'Mileage', detail: `${miles} mi at £${van.mile.toFixed(2)}/mi`, amount: miles * van.mile });
    if (q.helpers > 0) lines.push({ label: `Extra helpers × ${q.helpers}`, detail: `${hrs} hr at £28/hr each`, amount: q.helpers * hrs * 28 });
    if (q.stairs) lines.push({ label: 'Stairs, no lift', detail: 'Per floor handling', amount: 35 });
    if (q.packing) lines.push({ label: 'Packing service', detail: 'Crew pack + materials kit', amount: 120 + q.size * 40 });
    if (q.timedWindow) lines.push({ label: 'Timed venue window', detail: 'Guaranteed load-in slot', amount: 45 });
    if (q.weekend) {
      const sub = lines.reduce((s, l) => s + l.amount, 0);
      lines.push({ label: 'Weekend rate', detail: '+15% Sat / Sun', amount: sub * 0.15 });
    }
  }
  const net = lines.reduce((s, l) => s + l.amount, 0);
  const vat = net * 0.2;
  return { lines, net, vat, total: net + vat, miles, van };
}

export const gbp = (n: number) => '£' + n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function makeRef() {
  return 'NVG-' + (1000 + Math.floor(Math.random() * 8999));
}

export type Stage = 0 | 1 | 2 | 3;
export const STAGES = ['Booked', 'Collected', 'On the way', 'Delivered'];
export const BOOKINGS: Record<string, { postcode: string; from: string; to: string; stage: Stage; eta: string; window: string; driver: string; initials: string; rating: string; van: string; reg: string; service: string; progress: number; times: string[] }> = {
  'NVG-8421': { postcode: 'M1 5GD', from: 'LS1 4DY', to: 'M1 5GD', stage: 2, eta: '14:37', window: '14:15 – 15:00', driver: 'Callum Whitfield', initials: 'CW', rating: '4.96', van: 'Luton + Tail-Lift', reg: 'NV73 LGO', service: '2 bed flat removal', progress: 0.64, times: ['Mon 08:02', '11:48', '12:31', '—'] },
  'NVG-9104': { postcode: 'EH1 1YZ', from: 'G2 3AB', to: 'EH1 1YZ', stage: 3, eta: 'Delivered 10:52', window: '10:30 – 11:15', driver: 'Ailsa McRae', initials: 'AM', rating: '4.99', van: 'Medium Van', reg: 'NV24 SCO', service: 'Same-day business delivery', progress: 1, times: ['07:14', '09:06', '09:21', '10:52'] },
  'NVG-7730': { postcode: 'CF10 1EP', from: 'BS1 6QH', to: 'CF10 1EP', stage: 1, eta: '16:20', window: '16:00 – 17:00', driver: 'Rhys Pritchard', initials: 'RP', rating: '4.92', van: 'Long Wheelbase', reg: 'NV23 CYM', service: 'Event load-in · staging & AV', progress: 0.22, times: ['Sat 18:40', '13:55', '—', '—'] },
};
