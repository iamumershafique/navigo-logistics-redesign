import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Menu, MessageCircle, X, Building2, CalendarClock } from 'lucide-react';
import { WHATSAPP, gbp, makeRef, type Line } from '@/lib/data';

export function NavigoMark({
  size = 36,
  dark = false,
  bare = false,
}: {
  size?: number;
  dark?: boolean;
  bare?: boolean;
}) {
  const pillar = bare ? (dark ? '#F3EFE6' : '#071330') : dark ? '#071330' : '#F3EFE6';
  const accent = '#F26B1D';

  if (bare) {
    return (
      <svg width={size} height={size} viewBox="0 0 512 512" aria-hidden>
        <path d="m73.54 25.98-2.56 459.6h99.84l-2.688-309-54.34-41.28-0.128-88.51-40.13-20.8z" fill={pillar} />
        <path d="m343.5 60.8-0.96 152.6 71.94 56.26-72.45 73.54-0.96 142.3h100.2l-2.88-459.6-94.91 34.82z" fill={pillar} />
        <path d="m113.7 46.78v88.64l214.9 162.9-82.3 81.09v41.54l103.3-90.88 60.35-59.46-296.3-223.9z" fill={accent} />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 512 512" aria-hidden className="shrink-0">
      <rect
        width="512"
        height="512"
        rx="116"
        fill={dark ? '#F3EFE6' : '#071330'}
      />
      <rect
        x="10"
        y="10"
        width="492"
        height="492"
        rx="106"
        fill="none"
        stroke={dark ? 'rgba(7,19,48,0.12)' : 'rgba(243,239,230,0.14)'}
        strokeWidth="12"
      />
      <g transform="translate(72 72) scale(0.71875)">
        <path d="m73.54 25.98-2.56 459.6h99.84l-2.688-309-54.34-41.28-0.128-88.51-40.13-20.8z" fill={pillar} />
        <path d="m343.5 60.8-0.96 152.6 71.94 56.26-72.45 73.54-0.96 142.3h100.2l-2.88-459.6-94.91 34.82z" fill={pillar} />
        <path d="m113.7 46.78v88.64l214.9 162.9-82.3 81.09v41.54l103.3-90.88 60.35-59.46-296.3-223.9z" fill={accent} />
      </g>
    </svg>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="group flex items-center gap-3">
      <NavigoMark size={36} dark={dark} />
      <span className="flex flex-col leading-none">
        <span className="font-sans text-[17px] font-bold tracking-[0.06em] uppercase">
          Navigo<span className="text-primary">.</span>
        </span>
        <span className={`mt-0.5 font-mono text-[9px] uppercase tracking-[0.26em] ${dark ? 'text-[#F3EFE6]/60' : 'text-foreground/55'}`}>
          Logistics UK
        </span>
      </span>
    </span>
  );
}

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  );
}

export function Eyebrow({ n, children, light }: { n: string; children: ReactNode; light?: boolean }) {
  return (
    <div className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] ${light ? 'text-[#F3EFE6]/60' : 'text-muted-foreground'}`}>
      <span className="text-primary">{n}</span><span className={`h-px w-10 ${light ? 'bg-[#F3EFE6]/30' : 'bg-foreground/25'}`} />{children}
    </div>
  );
}

/* ---------- Modal ---------- */
export function Modal({ open, onClose, children, testid }: { open: boolean; onClose: () => void; children: ReactNode; testid: string }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    if (open) { window.addEventListener('keydown', k); document.body.style.overflow = 'hidden'; }
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-[#071330]/70 backdrop-blur-sm" onClick={onClose} />
          <motion.div data-testid={testid} className="relative max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-card p-6 shadow-2xl sm:rounded-3xl sm:p-8"
            initial={{ y: 60, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ type: 'spring', damping: 28, stiffness: 300 }}>
            <button data-testid="button-close-modal" onClick={onClose} className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border transition hover:rotate-90 hover:bg-muted"><X size={16} /></button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Global UI context ---------- */
export interface BookingDraft { title: string; total: number; lines: Line[]; from: string; to: string }
const Ctx = createContext<{ openBooking: (d: BookingDraft) => void; openBusiness: () => void }>({ openBooking: () => {}, openBusiness: () => {} });
export const useUI = () => useContext(Ctx);

const SLOTS = ['07:00 – 09:00', '09:00 – 11:00', '11:00 – 13:00', '13:00 – 15:00', '15:00 – 17:00', '17:00 – 19:00'];
function nextDays() {
  const out: Date[] = [];
  const d = new Date();
  for (let i = 1; i <= 7; i++) out.push(new Date(d.getFullYear(), d.getMonth(), d.getDate() + i));
  return out;
}

function BookingModal({ draft, onClose }: { draft: BookingDraft | null; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState(1);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [ref, setRef] = useState('');
  useEffect(() => { if (draft) { setStep(0); setName(''); setPhone(''); } }, [draft]);
  const days = nextDays();
  const ok = name.trim().length > 1 && phone.replace(/\D/g, '').length >= 10;
  return (
    <Modal open={!!draft} onClose={onClose} testid="modal-booking">
      {draft && step < 2 && (
        <>
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">Book in 2 minutes · Step {step + 1} of 2</div>
          <h3 className="mt-2 pr-10 text-3xl font-semibold tracking-tight">{draft.title}</h3>
          <div className="mt-1 font-mono text-sm text-muted-foreground">{draft.from.toUpperCase()} → {draft.to.toUpperCase()} · {gbp(draft.total)} inc. VAT</div>
          {step === 0 ? (
            <>
              <div className="mt-6 text-sm font-medium">Choose a day</div>
              <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-7">
                {days.map((d, i) => (
                  <button key={i} data-testid={`button-day-${i}`} onClick={() => setDay(i)} className={`rounded-xl border px-1 py-2.5 text-center transition ${day === i ? 'border-foreground bg-foreground text-background' : 'hover:border-foreground/50'}`}>
                    <div className="font-mono text-[10px] uppercase opacity-70">{d.toLocaleDateString('en-GB', { weekday: 'short' })}</div>
                    <div className="text-lg font-semibold">{d.getDate()}</div>
                  </button>
                ))}
              </div>
              <div className="mt-5 text-sm font-medium">Arrival window</div>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {SLOTS.map((s, i) => (
                  <button key={s} data-testid={`button-slot-${i}`} onClick={() => setSlot(i)} className={`rounded-xl border px-3 py-2.5 font-mono text-xs transition ${slot === i ? 'border-primary bg-primary/10 text-foreground' : 'hover:border-foreground/50'}`}>{s}</button>
                ))}
              </div>
              <button data-testid="button-booking-next" onClick={() => setStep(1)} className="mt-7 w-full rounded-full bg-foreground py-4 font-medium text-background transition hover:bg-primary">Continue</button>
            </>
          ) : (
            <>
              <div className="mt-6 space-y-3">
                <input data-testid="input-booking-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="w-full rounded-xl border bg-background px-4 py-3.5 outline-none focus:border-primary" />
                <input data-testid="input-booking-phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Mobile, e.g. 07700 900481" className="w-full rounded-xl border bg-background px-4 py-3.5 outline-none focus:border-primary" />
              </div>
              <div className="mt-4 rounded-xl bg-muted p-4 font-mono text-xs leading-6 text-muted-foreground">
                {days[day].toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })} · {SLOTS[slot]}<br />Pay by card on confirmation or invoice to a business account.
              </div>
              <div className="mt-6 flex gap-2">
                <button data-testid="button-booking-back" onClick={() => setStep(0)} className="rounded-full border px-6 py-4">Back</button>
                <button data-testid="button-booking-confirm" disabled={!ok} onClick={() => { setRef(makeRef()); setStep(2); }} className="flex-1 rounded-full bg-primary py-4 font-medium text-primary-foreground transition enabled:hover:bg-foreground disabled:opacity-40">Confirm booking</button>
              </div>
            </>
          )}
        </>
      )}
      {draft && step === 2 && (
        <div className="py-4 text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 12 }} className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#0E9F6E] text-white"><Check size={30} /></motion.div>
          <h3 className="mt-5 text-3xl font-semibold tracking-tight">You're booked, {name.split(' ')[0]}.</h3>
          <div className="mx-auto mt-5 inline-block rounded-2xl border-2 border-dashed border-foreground/20 px-8 py-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Reference</div>
            <div data-testid="text-booking-ref" className="font-mono text-3xl font-semibold">{ref}</div>
          </div>
          <p className="mx-auto mt-4 max-w-sm text-sm text-muted-foreground">{days[day].toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}, {SLOTS[slot]}. Driver details arrive by text the evening before.</p>
          <Link href="/track" onClick={onClose} data-testid="link-booking-track" className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-background">Open live tracking <ArrowUpRight size={16} /></Link>
        </div>
      )}
    </Modal>
  );
}

function BusinessModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [sent, setSent] = useState(false);
  const [f, setF] = useState({ company: '', email: '', volume: '1–5 jobs / month', note: '' });
  useEffect(() => { if (open) setSent(false); }, [open]);
  const ok = f.company.trim() && /\S+@\S+\.\S+/.test(f.email);
  return (
    <Modal open={open} onClose={onClose} testid="modal-business">
      {!sent ? (
        <>
          <Building2 className="text-primary" />
          <h3 className="mt-3 text-3xl font-semibold tracking-tight">Open a business account</h3>
          <p className="mt-2 text-sm text-muted-foreground">Monthly invoicing, saved addresses, a named account manager. Reply within one working hour.</p>
          <div className="mt-6 space-y-3">
            <input data-testid="input-business-company" value={f.company} onChange={(e) => setF({ ...f, company: e.target.value })} placeholder="Company name" className="w-full rounded-xl border bg-background px-4 py-3.5 outline-none focus:border-primary" />
            <input data-testid="input-business-email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} placeholder="Work email" className="w-full rounded-xl border bg-background px-4 py-3.5 outline-none focus:border-primary" />
            <div className="grid grid-cols-3 gap-2">
              {['1–5 jobs / month', '6–20 jobs / month', '20+ jobs / month'].map((v) => (
                <button key={v} data-testid={`button-volume-${v.split(' ')[0]}`} onClick={() => setF({ ...f, volume: v })} className={`rounded-xl border px-2 py-3 font-mono text-[11px] ${f.volume === v ? 'border-primary bg-primary/10' : ''}`}>{v}</button>
              ))}
            </div>
            <textarea data-testid="input-business-note" value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} rows={3} placeholder="What do you move? (optional)" className="w-full rounded-xl border bg-background px-4 py-3.5 outline-none focus:border-primary" />
          </div>
          <button data-testid="button-business-submit" disabled={!ok} onClick={() => setSent(true)} className="mt-6 w-full rounded-full bg-foreground py-4 font-medium text-background transition enabled:hover:bg-primary disabled:opacity-40">Request account</button>
          <a href={WHATSAPP} target="_blank" rel="noreferrer" data-testid="link-business-whatsapp" className="mt-3 flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground"><MessageCircle size={15} /> Or message us on WhatsApp</a>
        </>
      ) : (
        <div className="py-6 text-center">
          <CalendarClock className="mx-auto text-primary" size={36} />
          <h3 className="mt-4 text-3xl font-semibold tracking-tight">Request received.</h3>
          <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">An account manager will email {f.email} within one working hour to set up {f.company}.</p>
          <button data-testid="button-business-done" onClick={onClose} className="mt-6 rounded-full bg-foreground px-8 py-3.5 text-background">Done</button>
        </div>
      )}
    </Modal>
  );
}

export function UIProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<BookingDraft | null>(null);
  const [biz, setBiz] = useState(false);
  return (
    <Ctx.Provider value={{ openBooking: setDraft, openBusiness: () => setBiz(true) }}>
      {children}
      <BookingModal draft={draft} onClose={() => setDraft(null)} />
      <BusinessModal open={biz} onClose={() => setBiz(false)} />
    </Ctx.Provider>
  );
}

/* ---------- Nav ---------- */
const LINKS = [['Services', '/#services'], ['Quote', '/#quote'], ['Fleet', '/#fleet'], ['How it works', '/#journey'], ['FAQ', '/#faq']];
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [loc] = useLocation();
  const { openBusiness } = useUI();
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 30);
    f(); window.addEventListener('scroll', f); return () => window.removeEventListener('scroll', f);
  }, []);
  const dark = loc === '/' && !scrolled;
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <div className={`mx-auto flex max-w-[1360px] items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 sm:px-5 ${scrolled || loc !== '/' ? 'bg-card/85 shadow-[0_10px_40px_-20px_rgba(7,19,48,.35)] backdrop-blur-xl' : ''} ${dark ? 'text-[#F3EFE6]' : 'text-foreground'}`}>
        <Link href="/" data-testid="link-home"><Logo dark={dark} /></Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map(([l, h]) => (
            <a key={l} href={import.meta.env.BASE_URL.replace(/\/$/, '') + h} data-testid={`link-nav-${l.toLowerCase().replace(/ /g, '-')}`} className="rounded-full px-3.5 py-2 text-sm opacity-80 transition hover:bg-foreground/5 hover:opacity-100">{l}</a>
          ))}
          <Link href="/track" data-testid="link-nav-track" className="flex items-center gap-2 rounded-full px-3.5 py-2 text-sm opacity-80 hover:opacity-100">
            <span className="live-dot relative h-2 w-2 rounded-full bg-[#34D399]" /> Track
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <button data-testid="button-nav-business" onClick={openBusiness} className="hidden rounded-full border border-current/20 px-4 py-2 text-sm transition hover:border-current sm:block">Business account</button>
          <a href={import.meta.env.BASE_URL.replace(/\/$/, '') + '/#quote'} data-testid="link-nav-quote" className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:-translate-y-px">Get a price</a>
          <button data-testid="button-menu" onClick={() => setOpen(true)} className="grid h-9 w-9 place-items-center lg:hidden"><Menu size={20} /></button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="ink fixed inset-0 z-[60] flex flex-col p-6">
            <div className="flex items-center justify-between"><Logo dark /><button data-testid="button-menu-close" onClick={() => setOpen(false)}><X /></button></div>
            <div className="mt-12 flex flex-col gap-2">
              {[...LINKS, ['Live tracking', '/track']].map(([l, h], i) => (
                <motion.a key={l} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} href={import.meta.env.BASE_URL.replace(/\/$/, '') + h} onClick={() => setOpen(false)} data-testid={`link-mobile-${i}`} className="border-b border-white/10 py-4 text-4xl font-semibold tracking-tight">{l}</motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  const { openBusiness } = useUI();
  return (
    <footer className="ink relative overflow-hidden px-5 pb-10 pt-24 sm:px-10">
      <div className="mx-auto max-w-[1360px]">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-sm text-[#F3EFE6]/60">Removals, dedicated couriers, event logistics, storage and pallets. Mainland England, Scotland and Wales, seven days a week.</p>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" data-testid="link-footer-whatsapp" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0E9F6E] px-5 py-3 text-sm font-medium text-white"><MessageCircle size={16} /> WhatsApp quick help</a>
          </div>
          {[
            ['Services', ['Removals', 'Business deliveries', 'Event logistics', 'Storage', 'Pallet delivery']],
            ['Company', ['How pricing works', 'Fleet & rates', 'FAQ', 'Live tracking']],
          ].map(([h, items]) => (
            <div key={h as string}>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F3EFE6]/40">{h}</div>
              <ul className="mt-4 space-y-2.5 text-[#F3EFE6]/80">{(items as string[]).map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F3EFE6]/40">Accounts</div>
            <button data-testid="button-footer-business" onClick={openBusiness} className="mt-4 text-left text-[#F3EFE6]/80 underline-offset-4 hover:underline">Open a business account</button>
            <div className="mt-2.5 text-[#F3EFE6]/80">hello@navigologistics.io</div>
          </div>
        </div>
        <div className="mt-20 select-none text-[22vw] font-semibold leading-[0.8] tracking-[-0.06em] text-[#F3EFE6]/[0.06]">navigo</div>
        <div className="mt-6 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 font-mono text-[11px] text-[#F3EFE6]/40 sm:flex-row">
          <span>© {new Date().getFullYear()} Navigo Logistics Ltd. Prices shown + VAT unless stated.</span><span>Goods in transit cover to £50,000 · Public liability £5m</span>
        </div>
      </div>
    </footer>
  );
}
