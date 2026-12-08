import { useEffect, useMemo, useState } from 'react';
import { Link } from 'wouter';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Boxes, Building2, CalendarDays, Clock3, Home as HomeIcon, Minus, Plus, Package, Radio, ShieldCheck, Sofa, Truck, Warehouse } from 'lucide-react';
import { Eyebrow, NavigoMark, Reveal, useUI } from '@/components/shell';
import { IMG, PALLETS, PALLET_TIERS, SIZES, UNITS, VANS, gbp, quote, validPostcode, type ServiceKey, type Van } from '@/lib/data';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/* ---------------- HERO ---------------- */
function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 160]);
  const s = useTransform(scrollY, [0, 800], [1.05, 1.18]);
  const words = ['UK removals', 'and deliveries,'];
  return (
    <section className="ink relative min-h-[100dvh] overflow-hidden">
      <motion.img style={{ y, scale: s }} src={IMG('hero-van-branded.jpg')} alt="Navigo branded midnight-navy Luton van on a Georgian street at blue hour" className="absolute inset-0 h-full w-full object-cover object-center opacity-75" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#071330] via-[#071330]/45 to-[#071330]/25" />
      <div className="grid-lines absolute inset-0 opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="relative mx-auto flex min-h-[100dvh] max-w-[1360px] flex-col justify-end px-5 pb-12 pt-32 sm:px-10">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mb-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F3EFE6]/70">
          <span className="live-dot relative h-2 w-2 rounded-full bg-[#34D399]" /> 41 vans on the road right now · England · Scotland · Wales
        </motion.div>
        <h1 className="text-[15vw] font-semibold leading-[0.86] tracking-[-0.055em] sm:text-[11vw] lg:text-[9.2rem]">
          {words.map((w, i) => (
            <span key={w} className="block overflow-hidden"><motion.span className="block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.15 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}>{w}</motion.span></span>
          ))}
          <span className="block overflow-hidden"><motion.span className="block font-serif font-normal italic tracking-[-0.03em] text-primary" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}>priced in seconds.</motion.span></span>
        </h1>
        <div className="mt-10 grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="max-w-lg text-lg text-[#F3EFE6]/75">
            Every line of your price, up front. Van, driver, miles, helpers, stairs, VAT. Held for 72 hours, booked in two minutes, tracked to the minute.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }} className="flex flex-wrap gap-3">
            <a href={`${BASE}/#quote`} data-testid="link-hero-quote" className="group inline-flex items-center gap-3 rounded-full bg-primary py-4 pl-7 pr-5 font-medium text-white transition hover:pr-6">Price my job <span className="grid h-8 w-8 place-items-center rounded-full bg-white/15 transition group-hover:rotate-[-45deg]"><ArrowRight size={16} /></span></a>
            <Link href="/track" data-testid="link-hero-track" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-4 backdrop-blur transition hover:bg-white/10">Track a booking</Link>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1, duration: 0.9 }} className="absolute right-10 top-32 hidden w-[300px] rotate-[1.5deg] rounded-2xl bg-[#F3EFE6] p-5 text-[#071330] shadow-2xl xl:block">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-[#071330]/60">
            <span className="flex items-center gap-1.5 font-semibold text-[#071330]"><NavigoMark size={16} bare /> NVG-Q-2207</span>
            <span>Held 72h</span>
          </div>
          <div className="mt-3 font-mono text-sm">LS1 4DY → M1 5GD</div>
          <div className="mt-3 space-y-1.5 border-y border-dashed border-[#071330]/20 py-3 font-mono text-xs">
            {[['Call-out · Luton', '85.00'], ['Van + driver 3.5h', '262.50'], ['Mileage 47 mi', '94.00'], ['Helper × 1', '98.00'], ['VAT 20%', '107.90']].map(([a, b]) => <div key={a} className="flex justify-between"><span>{a}</span><span>£{b}</span></div>)}
          </div>
          <div className="mt-3 flex items-baseline justify-between"><span className="text-sm">Total</span><span className="text-3xl font-semibold tracking-tight">£647.40</span></div>
        </motion.div>
      </div>
    </section>
  );
}

function Ticker() {
  const items = ['Removals', 'Man & van', 'Same-day dedicated courier', 'Event logistics', 'Storage', 'Pallet delivery', 'Seven days a week', 'Mainland UK'];
  return (
    <div className="overflow-hidden border-b bg-primary py-4 text-primary-foreground">
      <div className="marquee flex w-max gap-10 whitespace-nowrap">
        {[...items, ...items, ...items, ...items].map((t, i) => <span key={i} className="flex items-center gap-10 text-xl font-medium tracking-tight">{t}<span className="h-2 w-2 rotate-45 bg-[#071330]" /></span>)}
      </div>
    </div>
  );
}

/* ---------------- SERVICES ---------------- */
const SERVICES = [
  { k: 'removals', n: 'Removals', icon: HomeIcon, img: 'removals-crew.jpg', tag: 'Home & office · Uniformed crew', body: 'Man & van or full crew up to four helpers. Packing service and materials kit, furniture disassembly and reassembly.', from: 'from £165' },
  { k: 'deliveries', n: 'Business Deliveries', icon: Truck, img: 'deliveries-branded.jpg', tag: 'Same-day & scheduled · Dedicated van', body: 'A dedicated van and one driver, door to door. No depots, no hand-offs. Monthly invoicing for account customers.', from: 'from £110' },
  { k: 'events', n: 'Event Logistics', icon: Radio, img: 'events-branded.jpg', tag: 'Stands, staging, AV', body: 'Timed venue load-in and load-out windows, seven days a week, with storage between shows.', from: 'from £245' },
  { k: 'storage', n: 'Storage', icon: Warehouse, img: 'storage-containers.jpg', tag: 'Short & long-term · Sealed containers', body: 'Secure storage between homes, refits or shows, with collection and return on the date you choose.', from: 'from £14.50/wk' },
  { k: 'pallets', n: 'Pallet Delivery', icon: Boxes, img: 'pallets-branded.jpg', tag: 'Quarter to full · UK freight', body: 'Across mainland Britain. Economy, next day, or timed to the slot your goods-in team actually works.', from: 'from £49' },
];
function Services({ onPick }: { onPick: (k: ServiceKey) => void }) {
  const [active, setActive] = useState(0);
  return (
    <section id="services" className="px-5 py-28 sm:px-10">
      <div className="mx-auto max-w-[1360px]">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <Eyebrow n="01">Five services, one standard</Eyebrow>
            <h2 className="mt-6 text-5xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-7xl">One van.<br /><span className="font-serif font-normal italic text-primary">One driver.</span><br />Door to door.</h2>
            <div className="relative mt-10 hidden aspect-[4/5] overflow-hidden rounded-3xl lg:block">
              <AnimatePresence mode="popLayout">
                <motion.img key={SERVICES[active].img + active} src={IMG(SERVICES[active].img)} alt={SERVICES[active].n} initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }} className="absolute inset-0 h-full w-full object-cover" />
              </AnimatePresence>
              <div className="absolute bottom-4 left-4 rounded-full bg-card/90 px-4 py-2 font-mono text-xs backdrop-blur">{SERVICES[active].tag}</div>
            </div>
          </Reveal>
          <div className="lg:pt-24">
            {SERVICES.map((s, i) => (
              <Reveal key={s.k} delay={i * 0.06}>
                <div data-testid={`card-service-${s.k}`} onMouseEnter={() => setActive(i)} className={`group border-t py-8 transition ${active === i ? 'border-foreground' : ''}`}>
                  <div className="flex items-start gap-5">
                    <span className="mt-2 font-mono text-xs text-muted-foreground">0{i + 1}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">{s.n}</h3>
                        <s.icon className={`shrink-0 transition ${active === i ? 'text-primary' : 'text-muted-foreground'}`} />
                      </div>
                      <p className="mt-3 max-w-md text-muted-foreground">{s.body}</p>
                      <div className="mt-4 flex items-center gap-4">
                        <span className="font-mono text-sm">{s.from}</span>
                        <button data-testid={`button-service-quote-${s.k}`} onClick={() => onPick(s.k as ServiceKey)} className="inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline">Price it <ArrowUpRight size={14} /></button>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- QUOTE ---------------- */
const TABS: { k: ServiceKey; n: string }[] = [{ k: 'removals', n: 'Removals' }, { k: 'deliveries', n: 'Deliveries' }, { k: 'pallets', n: 'Pallets' }, { k: 'storage', n: 'Storage' }, { k: 'events', n: 'Events' }];
const Toggle = ({ on, set, label, id }: { on: boolean; set: (b: boolean) => void; label: string; id: string }) => (
  <button data-testid={`toggle-${id}`} onClick={() => set(!on)} className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${on ? 'border-foreground bg-foreground text-background' : 'bg-background hover:border-foreground/40'}`}>
    {label}<span className={`relative h-5 w-9 rounded-full transition ${on ? 'bg-primary' : 'bg-foreground/15'}`}><span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${on ? 'left-[18px]' : 'left-0.5'}`} /></span>
  </button>
);
const Chip = ({ on, onClick, children, id }: { on: boolean; onClick: () => void; children: React.ReactNode; id: string }) => (
  <button data-testid={id} onClick={onClick} className={`rounded-xl border px-3 py-2.5 text-sm transition ${on ? 'border-primary bg-primary/10 font-medium' : 'bg-background hover:border-foreground/40'}`}>{children}</button>
);

function QuoteCalc({ service, setService }: { service: ServiceKey; setService: (k: ServiceKey) => void }) {
  const { openBooking } = useUI();
  const [from, setFrom] = useState('LS1 4DY');
  const [to, setTo] = useState('M1 5GD');
  const [vanId, setVan] = useState<Van['id']>('luton');
  const [helpers, setHelpers] = useState(1);
  const [stairs, setStairs] = useState(false);
  const [packing, setPacking] = useState(false);
  const [weekend, setWeekend] = useState(false);
  const [size, setSize] = useState(2);
  const [palletTier, setTier] = useState(1);
  const [unit, setUnit] = useState(1);
  const [timed, setTimed] = useState(true);
  useEffect(() => { setSize(service === 'storage' ? 4 : service === 'pallets' ? 1 : 2); }, [service]);
  const valid = validPostcode(from) && validPostcode(to);
  const q = useMemo(() => quote({ service, from, to, vanId, helpers, stairs, packing, weekend, size, palletTier, storageUnit: unit, timedWindow: service === 'events' && timed }), [service, from, to, vanId, helpers, stairs, packing, weekend, size, palletTier, unit, timed]);
  const usesVan = service !== 'pallets';
  const title = service === 'pallets' ? `${PALLETS[size]?.n ?? 'Quarter'} pallet` : service === 'storage' ? `${UNITS[unit].n} storage` : `${TABS.find((t) => t.k === service)!.n} · ${q.van.name}`;
  return (
    <section id="quote" className="relative bg-muted/60 px-5 py-28 sm:px-10">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-[1360px]">
        <Reveal>
          <Eyebrow n="02">Instant quote</Eyebrow>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-7xl">The whole price.<br /><span className="font-serif font-normal italic">Line by line.</span></h2>
            <p className="max-w-sm text-muted-foreground">No "from" prices that double on the day. Change anything and watch every line recalculate.</p>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          <Reveal className="rounded-3xl border bg-card p-5 sm:p-8">
            <div className="flex gap-1 overflow-x-auto rounded-2xl bg-muted p-1">
              {TABS.map((t) => (
                <button key={t.k} data-testid={`tab-quote-${t.k}`} onClick={() => setService(t.k)} className={`relative flex-1 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium transition ${service === t.k ? 'text-background' : 'text-muted-foreground hover:text-foreground'}`}>
                  {service === t.k && <motion.span layoutId="tab" className="absolute inset-0 rounded-xl bg-foreground" transition={{ type: 'spring', damping: 30, stiffness: 400 }} />}
                  <span className="relative">{t.n}</span>
                </button>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-end gap-3">
              {[[from, setFrom, service === 'storage' ? 'Collect from' : 'From', 'from'], [to, setTo, service === 'storage' ? 'Return to' : 'To', 'to']].map(([v, s, l, id], i) => (
                <div key={id as string} className={i === 1 ? 'col-start-3' : ''}>
                  <label className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">{l as string}</label>
                  <input data-testid={`input-postcode-${id}`} value={v as string} onChange={(e) => (s as (x: string) => void)(e.target.value.toUpperCase())} className={`mt-1.5 w-full rounded-xl border bg-background px-4 py-3.5 font-mono text-lg uppercase outline-none transition focus:border-primary ${validPostcode(v as string) ? '' : 'border-destructive'}`} />
                </div>
              )).reduce<React.ReactNode[]>((a, el, i) => (i === 1 ? [...a, <ArrowRight key="arr" className="col-start-2 row-start-1 mb-4 text-primary" />, el] : [...a, el]), [])}
            </div>
            {!valid && <p data-testid="text-postcode-error" className="mt-2 text-sm text-destructive">Enter a valid UK postcode, e.g. LS1 4DY.</p>}

            {service === 'removals' && (
              <div className="mt-6"><div className="text-sm font-medium">Move size</div><div className="mt-2 grid grid-cols-5 gap-2">{SIZES.map((s, i) => <Chip key={s} id={`chip-size-${i}`} on={size === i} onClick={() => { setSize(i); setVan(i === 0 ? 'medium' : i === 1 ? 'lwb' : i <= 3 ? 'luton' : 'truck'); }}>{s}</Chip>)}</div></div>
            )}
            {service === 'pallets' && (
              <div className="mt-6 space-y-4">
                <div><div className="text-sm font-medium">Pallet size</div><div className="mt-2 grid grid-cols-3 gap-2">{PALLETS.map((p, i) => <Chip key={p.n} id={`chip-pallet-${i}`} on={size === i} onClick={() => setSize(i)}>{p.n} · £{p.p}</Chip>)}</div></div>
                <div><div className="text-sm font-medium">Service level</div><div className="mt-2 grid grid-cols-3 gap-2">{PALLET_TIERS.map((t, i) => <Chip key={t.n} id={`chip-tier-${i}`} on={palletTier === i} onClick={() => setTier(i)}>{t.n}<div className="font-mono text-[10px] opacity-60">{t.d}</div></Chip>)}</div></div>
              </div>
            )}
            {service === 'storage' && (
              <div className="mt-6 space-y-4">
                <div><div className="text-sm font-medium">Unit</div><div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">{UNITS.map((u, i) => <Chip key={u.n} id={`chip-unit-${i}`} on={unit === i} onClick={() => setUnit(i)}>{u.n}<div className="font-mono text-[10px] opacity-60">{u.v}</div></Chip>)}</div></div>
                <div className="flex items-center justify-between rounded-xl border bg-background px-4 py-3"><span className="text-sm">Weeks in storage</span><Stepper v={size} set={setSize} min={1} max={52} id="weeks" /></div>
              </div>
            )}
            {usesVan && (
              <div className="mt-6"><div className="text-sm font-medium">Vehicle</div>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">{VANS.map((v) => <Chip key={v.id} id={`chip-van-${v.id}`} on={vanId === v.id} onClick={() => setVan(v.id)}>{v.name}<div className="font-mono text-[10px] opacity-60">{v.vol} · £{v.rate}/hr</div></Chip>)}</div>
              </div>
            )}
            {(service === 'removals' || service === 'events' || service === 'deliveries') && (
              <div className="mt-4 flex items-center justify-between rounded-xl border bg-background px-4 py-3"><span className="text-sm">Extra helpers <span className="text-muted-foreground">(up to 4)</span></span><Stepper v={helpers} set={setHelpers} min={0} max={4} id="helpers" /></div>
            )}
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {service !== 'pallets' && service !== 'storage' && <Toggle id="stairs" label="Stairs, no lift" on={stairs} set={setStairs} />}
              {(service === 'removals' || service === 'storage') && <Toggle id="packing" label="Packing kit" on={packing} set={setPacking} />}
              {service === 'events' && <Toggle id="timed" label="Timed venue slot" on={timed} set={setTimed} />}
              {service !== 'storage' && <Toggle id="weekend" label="Weekend" on={weekend} set={setWeekend} />}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="ink relative flex flex-col overflow-hidden rounded-3xl p-6 sm:p-8">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-[#F3EFE6]/50"><span>Your price</span><span className="flex items-center gap-2"><Clock3 size={12} /> Held for 72 hours</span></div>
            <div className="mt-3 font-mono text-sm text-[#F3EFE6]/70" data-testid="text-quote-route">{from} → {to} · ~{q.miles} mi</div>
            <div className="mt-6 flex-1 space-y-0">
              <AnimatePresence initial={false}>
                {q.lines.map((l) => (
                  <motion.div layout key={l.label} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, height: 0 }} className="flex items-baseline justify-between gap-4 border-b border-dashed border-white/12 py-3">
                    <div><div className="text-[15px]">{l.label}</div><div className="font-mono text-[11px] text-[#F3EFE6]/45">{l.detail}</div></div>
                    <div className="font-mono tabular-nums">{gbp(l.amount)}</div>
                  </motion.div>
                ))}
              </AnimatePresence>
              <div className="flex justify-between py-3 font-mono text-sm text-[#F3EFE6]/60"><span>Subtotal</span><span>{gbp(q.net)}</span></div>
              <div className="flex justify-between font-mono text-sm text-[#F3EFE6]/60"><span>VAT 20%</span><span data-testid="text-quote-vat">{gbp(q.vat)}</span></div>
            </div>
            <div className="mt-8 flex items-end justify-between">
              <span className="text-[#F3EFE6]/60">Total inc. VAT</span>
              <motion.span key={q.total.toFixed(2)} initial={{ opacity: 0.4, y: 6 }} animate={{ opacity: 1, y: 0 }} data-testid="text-quote-total" className="text-5xl font-semibold tracking-tight sm:text-6xl">{valid ? gbp(q.total) : '—'}</motion.span>
            </div>
            <button data-testid="button-book-quote" disabled={!valid} onClick={() => openBooking({ title, total: q.total, lines: q.lines, from, to })} className="group mt-6 flex items-center justify-between rounded-full bg-primary py-3 pl-7 pr-3 font-medium text-white transition hover:bg-[#C94C09] disabled:opacity-40">
              Book this price in 2 minutes <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15 transition group-hover:translate-x-1"><ArrowRight size={18} /></span>
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
function Stepper({ v, set, min, max, id }: { v: number; set: (n: number) => void; min: number; max: number; id: string }) {
  return (
    <div className="flex items-center gap-3">
      <button data-testid={`button-${id}-minus`} onClick={() => set(Math.max(min, v - 1))} className="grid h-8 w-8 place-items-center rounded-full border transition hover:bg-muted"><Minus size={14} /></button>
      <span data-testid={`text-${id}`} className="w-6 text-center font-mono">{v}</span>
      <button data-testid={`button-${id}-plus`} onClick={() => set(Math.min(max, v + 1))} className="grid h-8 w-8 place-items-center rounded-full border transition hover:bg-muted"><Plus size={14} /></button>
    </div>
  );
}

/* ---------------- FLEET ---------------- */
function VanShape({ len, tall }: { len: number; tall: number }) {
  const w = 220 * len, h = 70 + tall * 30;
  const boxW = w * 0.78;
  const boxH = h - 20;
  return (
    <svg viewBox={`0 0 ${w + 20} ${h + 30}`} className="h-28 w-auto" aria-hidden>
      <rect x="0" y={30} width={boxW} height={boxH} rx="6" fill="currentColor" opacity=".92" />
      {/* Navigo orange side livery stripe & monogram */}
      <rect x="12" y={30 + boxH - 12} width={boxW - 24} height="3.5" rx="1.5" fill="#F26B1D" />
      <g transform={`translate(${14} ${30 + boxH * 0.24}) scale(${Math.min(boxH / 1600, 0.048)})`}>
        <path d="m73.54 25.98-2.56 459.6h99.84l-2.688-309-54.34-41.28-0.128-88.51-40.13-20.8z" fill="#071330" />
        <path d="m343.5 60.8-0.96 152.6 71.94 56.26-72.45 73.54-0.96 142.3h100.2l-2.88-459.6-94.91 34.82z" fill="#071330" />
        <path d="m113.7 46.78v88.64l214.9 162.9-82.3 81.09v41.54l103.3-90.88 60.35-59.46-296.3-223.9z" fill="#F26B1D" />
      </g>
      <text x={42} y={30 + boxH * 0.24 + 17} fill="#071330" fontSize="11" fontWeight="700" letterSpacing="1.8" fontFamily="monospace">NAVIGO</text>
      <path d={`M${w * 0.78} ${h * 0.35} h${w * 0.12} l${w * 0.12} ${h * 0.25} v${h * 0.4 - 10} h-${w * 0.24} z`} fill="currentColor" opacity=".92" />
      <rect x={w * 0.8} y={h * 0.4} width={w * 0.08} height={h * 0.15} fill="#F26B1D" />
      <circle cx={w * 0.18} cy={h + 10} r="13" fill="#071330" stroke="#F3EFE6" strokeWidth="4" />
      <circle cx={w * 0.85} cy={h + 10} r="13" fill="#071330" stroke="#F3EFE6" strokeWidth="4" />
    </svg>
  );
}
function Fleet() {
  return (
    <section id="fleet" className="ink px-5 py-28 sm:px-10">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <Eyebrow n="03" light>Fleet & transparent rates</Eyebrow>
          <h2 className="mt-6 max-w-3xl text-5xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-7xl">Our rate card. <span className="font-serif font-normal italic text-primary">Published.</span></h2>
        </Reveal>
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-white/10 md:grid-cols-2 xl:grid-cols-4">
          {VANS.map((v, i) => (
            <Reveal key={v.id} delay={i * 0.08} className="group bg-[#071330] p-7 transition hover:bg-[#0B1F4B]">
              <div data-testid={`card-van-${v.id}`}>
                <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.15em] text-[#F3EFE6]/45"><span>{v.vol}</span><span>{v.payload}</span></div>
                <div className="mt-6 flex h-32 items-end text-[#F3EFE6] transition duration-500 group-hover:translate-x-2"><VanShape len={v.len} tall={i / 3} /></div>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight">{v.name}</h3>
                <p className="mt-1 text-sm text-[#F3EFE6]/55">{v.fit}</p>
                <div className="mt-6 grid grid-cols-2 gap-y-3 border-t border-white/10 pt-5 font-mono text-sm">
                  <span className="text-[#F3EFE6]/45">Hourly</span><span className="text-right text-xl text-primary">£{v.rate}</span>
                  <span className="text-[#F3EFE6]/45">Per mile</span><span className="text-right">£{v.mile.toFixed(2)}</span>
                  <span className="text-[#F3EFE6]/45">Minimum</span><span className="text-right">{v.min} hr</span>
                  <span className="text-[#F3EFE6]/45">Call-out</span><span className="text-right">£{v.callout}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 font-mono text-xs text-[#F3EFE6]/45">All rates + VAT. Extra helpers £28/hr. Weekend +15%. 7.5 tonne truck by arrangement for larger house moves and commercial runs.</p>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {[
            { img: 'removals-crew.jpg', label: '01 · Uniformed crews', title: 'Vetted full-time staff in Navigo kit' },
            { img: 'storage-containers.jpg', label: '02 · Sealed containers', title: 'Dedicated steel units in our UK hubs' },
            { img: 'deliveries-branded.jpg', label: '03 · Liveried fleet', title: 'GPS-tracked vans, zero subcontracting' },
          ].map((item, i) => (
            <Reveal key={item.img} delay={i * 0.08} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B1F4B]">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={IMG(item.img)} alt={item.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">{item.label}</div>
                <div className="mt-1.5 text-lg font-medium tracking-tight text-[#F3EFE6]">{item.title}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- TRACK TEASER ---------------- */
function TrackTeaser() {
  const [p, setP] = useState(0);
  useEffect(() => { const t = setInterval(() => setP((x) => (x + 1) % 4), 1800); return () => clearInterval(t); }, []);
  const st = ['Booked', 'Collected', 'On the way', 'Delivered'];
  return (
    <section className="px-5 py-28 sm:px-10">
      <div className="mx-auto grid max-w-[1360px] items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <Eyebrow n="04">Live tracking</Eyebrow>
          <h2 className="mt-6 text-5xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-7xl">Watch it arrive.<br /><span className="font-serif font-normal italic text-accent">To the minute.</span></h2>
          <p className="mt-6 max-w-md text-muted-foreground">Your driver's name, face and registration the night before. A live ETA on the day. A delivery photo the second it lands.</p>
          <Link href="/track" data-testid="link-teaser-track" className="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-4 text-background transition hover:bg-accent">Try it with NVG-8421 <ArrowUpRight size={16} /></Link>
        </Reveal>
        <Reveal delay={0.1} className="rounded-3xl border bg-card p-6 shadow-[0_40px_80px_-40px_rgba(7,19,48,.35)] sm:p-8">
          <div className="flex items-center justify-between">
            <div><div className="font-mono text-xs text-muted-foreground">NVG-8421 · LS1 → M1</div><div className="mt-1 text-2xl font-semibold">ETA 14:37</div></div>
            <span className="flex items-center gap-2 rounded-full bg-[#0E9F6E]/10 px-3 py-1.5 font-mono text-xs text-[#0E9F6E]"><span className="live-dot relative h-2 w-2 rounded-full bg-[#34D399]" />Live</span>
          </div>
          <div className="relative mt-8 h-1.5 rounded-full bg-muted"><motion.div animate={{ width: `${(p / 3) * 100}%` }} transition={{ duration: 0.8 }} className="h-full rounded-full bg-[#0E9F6E]" /></div>
          <div className="mt-4 grid grid-cols-4 text-center text-xs">{st.map((s, i) => <span key={s} className={`transition ${i <= p ? 'font-medium text-foreground' : 'text-muted-foreground'}`}>{s}</span>)}</div>
          <div className="mt-8 flex items-center gap-4 rounded-2xl bg-muted p-4">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-foreground font-semibold text-background">CW</div>
            <div className="flex-1"><div className="font-medium">Callum Whitfield</div><div className="font-mono text-xs text-muted-foreground">Luton + Tail-Lift · NV73 LGO</div></div>
            <div className="font-mono text-sm">4.96</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- JOURNEY ---------------- */
const STEPS = [
  { t: 'Price it', d: 'Postcodes, size, extras. Every line shown, held 72 hours.', i: Package },
  { t: 'Book it', d: 'Pick a day and a two-hour window. Two minutes, start to finish.', i: CalendarDays },
  { t: 'Meet your driver', d: 'Name, photo and registration texted the evening before.', i: ShieldCheck },
  { t: 'Track it', d: 'Collected, on the way, ETA updating live as they drive.', i: Truck },
  { t: 'Delivered', d: 'Signed, photographed, and invoiced to the penny you were quoted.', i: Sofa },
];
function Journey() {
  return (
    <section id="journey" className="border-y bg-card px-5 py-28 sm:px-10">
      <div className="mx-auto max-w-[1360px]">
        <Reveal><Eyebrow n="05">From quote to delivered</Eyebrow><h2 className="mt-6 text-5xl font-semibold tracking-[-0.04em] sm:text-7xl">Five steps. <span className="font-serif font-normal italic">No surprises.</span></h2></Reveal>
        <div className="relative mt-16 grid gap-10 md:grid-cols-5 md:gap-6">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-foreground/15 md:block" />
          {STEPS.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.1}>
              <div data-testid={`step-${i}`} className="relative">
                <div className={`relative grid h-12 w-12 place-items-center rounded-full border-2 ${i === 4 ? 'border-[#0E9F6E] bg-[#0E9F6E] text-white' : 'border-foreground bg-card'}`}><s.i size={18} /></div>
                <div className="mt-6 font-mono text-xs text-primary">Step 0{i + 1}</div>
                <h3 className="mt-1 text-2xl font-semibold tracking-tight">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- PROMISES ---------------- */
function Promises() {
  const stats = [['72h', 'price hold on every quote'], ['7', 'days a week, bank holidays too'], ['4.94', 'average driver rating, 2,318 jobs'], ['£50k', 'goods-in-transit cover as standard']];
  return (
    <section className="relative overflow-hidden px-5 py-28 sm:px-10">
      <div className="mx-auto grid max-w-[1360px] gap-12 lg:grid-cols-[1fr_1.2fr]">
        <Reveal className="relative aspect-[4/5] overflow-hidden rounded-3xl lg:aspect-auto">
          <img src={IMG('pallets-branded.jpg')} alt="Uniformed Navigo operator inspecting pallets beside a branded midnight-navy shipping container and curtain-side lorry" className="h-full w-full object-cover" />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#071330] via-[#071330]/75 to-transparent p-6 pt-16 text-[#F3EFE6]">
            <p className="font-serif text-2xl italic leading-snug">"Load-in at 05:30, out by 23:00, stored for three weeks between shows. Not one missed window."</p>
            <div className="mt-3 font-mono text-xs opacity-70">Harriet Okafor · Production lead, Fenwick Stands</div>
          </div>
        </Reveal>
        <div>
          <Reveal><Eyebrow n="06">The Navigo standard</Eyebrow><h2 className="mt-6 text-5xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-6xl">Promises we print on the invoice.</h2></Reveal>
          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border bg-border">
            {stats.map(([n, l], i) => (
              <Reveal key={n} delay={i * 0.08} className="bg-background p-6 sm:p-8">
                <div className="text-5xl font-semibold tracking-tight sm:text-6xl">{n}</div>
                <div className="mt-2 text-sm text-muted-foreground">{l}</div>
              </Reveal>
            ))}
          </div>
          <ul className="mt-8 space-y-3">
            {['The price you book is the price you pay, unless you add time on the day.', 'One driver, one van, door to door. Your goods never sit in a depot.', 'Mainland England, Scotland and Wales, including the Highlands by arrangement.'].map((t) => (
              <li key={t} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-primary" />{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
const FAQS = [
  ['How does your pricing work?', 'A call-out fee for the vehicle, an hourly rate for van and driver (with a minimum), a per-mile charge, then any extras you choose: helpers, stairs, packing, weekend. VAT at 20% is shown separately. Everything is on the quote before you book.'],
  ['What if the job takes longer than quoted?', 'Extra time is billed in 15-minute blocks at the same hourly rate on your quote. Your driver will tell you before you cross into extra time, never after.'],
  ['Can I change my date?', 'Yes, free of charge up to 48 hours before your slot. Inside 48 hours we will always try to move you, with a £25 rebooking fee if the van has already been allocated.'],
  ['Do you work weekends?', 'Seven days a week, including most bank holidays. Saturday and Sunday jobs carry a 15% weekend rate, shown as its own line.'],
  ['Which areas do you cover?', 'All of mainland England, Scotland and Wales. Highlands and some island routes are available by arrangement.'],
  ['How much does a man and van cost?', 'A Medium Van with driver is £55/hr with a two-hour minimum, plus £1.50/mi and a £55 call-out, all + VAT. A typical local studio move lands between £165 and £240 inc. VAT.'],
  ['How far ahead should I book?', 'Same-day is often possible for couriers. For removals, three to seven days is comfortable; Fridays and month-end go first.'],
  ['How can I pay?', 'Card at booking for personal moves. Business account customers get monthly invoicing on 30-day terms.'],
];
function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-muted/60 px-5 py-28 sm:px-10">
      <div className="mx-auto grid max-w-[1360px] gap-12 lg:grid-cols-[1fr_1.6fr]">
        <Reveal><Eyebrow n="07">Plain English</Eyebrow><h2 className="mt-6 text-5xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-6xl">Questions, <span className="font-serif font-normal italic">answered straight.</span></h2></Reveal>
        <div>
          {FAQS.map(([q, a], i) => (
            <div key={q} className="border-b border-foreground/15">
              <button data-testid={`button-faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left text-xl font-medium tracking-tight">
                {q}<motion.span animate={{ rotate: open === i ? 45 : 0 }} className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition ${open === i ? 'border-primary bg-primary text-white' : ''}`}><Plus size={16} /></motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="max-w-2xl pb-6 text-muted-foreground">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  const { openBusiness } = useUI();
  return (
    <section className="px-5 py-24 sm:px-10">
      <div className="relative mx-auto max-w-[1360px] overflow-hidden rounded-[2rem] bg-primary p-8 text-white sm:p-16">
        <div className="grid-lines absolute inset-0 opacity-40" />
        <div className="relative grid items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
          <h2 className="text-5xl font-semibold leading-[0.92] tracking-[-0.045em] sm:text-7xl">Moving stock every week? <span className="font-serif font-normal italic text-[#071330]">Get an account.</span></h2>
          <div>
            <p className="text-white/85">Monthly invoicing, saved addresses, priority same-day vans and one account manager who knows your loading bay.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button data-testid="button-cta-business" onClick={openBusiness} className="inline-flex items-center gap-2 rounded-full bg-[#071330] px-6 py-4 font-medium text-[#F3EFE6] transition hover:-translate-y-0.5"><Building2 size={16} /> Open business account</button>
              <a href={`${BASE}/#quote`} data-testid="link-cta-quote" className="rounded-full border border-white/40 px-6 py-4 transition hover:bg-white/10">Get a price</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [service, setService] = useState<ServiceKey>('removals');
  const pick = (k: ServiceKey) => { setService(k); document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' }); };
  return (
    <main>
      <Hero />
      <Ticker />
      <Services onPick={pick} />
      <QuoteCalc service={service} setService={setService} />
      <Fleet />
      <TrackTeaser />
      <Journey />
      <Promises />
      <FAQ />
      <CTA />
    </main>
  );
}
