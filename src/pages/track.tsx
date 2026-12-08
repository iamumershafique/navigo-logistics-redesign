import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Check, MapPin, MessageCircle, Phone, Search, Star, Truck } from 'lucide-react';
import { Eyebrow } from '@/components/shell';
import { BOOKINGS, IMG, STAGES, WHATSAPP } from '@/lib/data';

export default function Track() {
  const [ref, setRef] = useState('');
  const [pc, setPc] = useState('');
  const [active, setActive] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const lookup = (r = ref, p = pc) => {
    const key = r.trim().toUpperCase();
    const b = BOOKINGS[key];
    setError(''); setLoading(true); setActive(null);
    setTimeout(() => {
      setLoading(false);
      if (!b) return setError(`We can't find ${key || 'that reference'}. Check your confirmation text, or try a sample below.`);
      if (p && p.replace(/\s/g, '').toUpperCase() !== b.postcode.replace(/\s/g, '')) return setError('That postcode doesn’t match the delivery address on this booking.');
      setActive(key);
    }, 650);
  };
  const b = active ? BOOKINGS[active] : null;

  return (
    <main className="min-h-[100dvh] px-5 pb-24 pt-32 sm:px-10">
      <div className="mx-auto max-w-[1180px]">
        <Eyebrow n="◆">Live tracking</Eyebrow>
        <h1 className="mt-6 text-5xl font-semibold leading-[0.92] tracking-[-0.045em] sm:text-8xl">Where's my <span className="font-serif font-normal italic text-primary">van?</span></h1>

        <form onSubmit={(e) => { e.preventDefault(); lookup(); }} className="mt-10 grid gap-3 rounded-3xl border bg-card p-3 sm:grid-cols-[1.3fr_1fr_auto]">
          <input data-testid="input-track-ref" value={ref} onChange={(e) => setRef(e.target.value.toUpperCase())} placeholder="Booking reference, e.g. NVG-8421" className="rounded-2xl bg-muted px-5 py-4 font-mono outline-none focus:ring-2 focus:ring-primary" />
          <input data-testid="input-track-postcode" value={pc} onChange={(e) => setPc(e.target.value.toUpperCase())} placeholder="Delivery postcode (optional)" className="rounded-2xl bg-muted px-5 py-4 font-mono outline-none focus:ring-2 focus:ring-primary" />
          <button data-testid="button-track-submit" className="flex items-center justify-center gap-2 rounded-2xl bg-foreground px-7 py-4 font-medium text-background transition hover:bg-primary"><Search size={17} /> Track</button>
        </form>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          Try a sample:
          {Object.entries(BOOKINGS).map(([k, v]) => (
            <button key={k} data-testid={`button-sample-${k}`} onClick={() => { setRef(k); setPc(v.postcode); lookup(k, v.postcode); }} className="rounded-full border bg-card px-3.5 py-1.5 font-mono text-xs text-foreground transition hover:border-primary">{k} · {v.postcode}</button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {loading && (
            <motion.div key="l" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-10 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
              <div className="h-96 animate-pulse rounded-3xl bg-muted" /><div className="h-96 animate-pulse rounded-3xl bg-muted" />
            </motion.div>
          )}
          {error && !loading && (
            <motion.div key="e" data-testid="text-track-error" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-10 rounded-3xl border border-destructive/30 bg-destructive/5 p-8">
              <div className="text-xl font-medium">{error}</div>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm text-accent"><MessageCircle size={15} /> Ask us on WhatsApp</a>
            </motion.div>
          )}
          {!b && !loading && !error && (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-10 grid place-items-center rounded-3xl border border-dashed p-16 text-center">
              <Truck className="text-muted-foreground" size={40} />
              <p className="mt-4 max-w-sm text-muted-foreground">Enter the reference from your confirmation text. Your timeline, driver and arrival window will appear here.</p>
            </motion.div>
          )}
          {b && !loading && (
            <motion.div key={active} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-10 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
              <div className="ink relative overflow-hidden rounded-3xl p-6 sm:p-8">
                <div className="grid-lines absolute inset-0 opacity-20" />
                <div className="relative">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div><div className="font-mono text-xs text-[#F3EFE6]/50" data-testid="text-track-ref">{active} · {b.service}</div>
                      <div className="mt-2 text-5xl font-semibold tracking-tight" data-testid="text-track-eta">{b.stage === 3 ? b.eta : `ETA ${b.eta}`}</div>
                      <div className="mt-1 font-mono text-sm text-[#F3EFE6]/60">Window {b.window}</div></div>
                    <span className={`flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-xs ${b.stage === 3 ? 'bg-[#34D399] text-[#071330]' : 'bg-[#34D399]/15 text-[#34D399]'}`} data-testid="status-track">
                      {b.stage < 3 && <span className="live-dot relative h-2 w-2 rounded-full bg-[#34D399]" />}{STAGES[b.stage]}
                    </span>
                  </div>
                  {/* route */}
                  <div className="relative mt-10 h-40">
                    <svg viewBox="0 0 600 160" className="h-full w-full" preserveAspectRatio="none">
                      <path d="M20 130 C 160 130, 180 30, 320 60 S 500 30, 580 30" fill="none" stroke="rgba(243,239,230,.18)" strokeWidth="3" strokeDasharray="6 8" />
                      <motion.path d="M20 130 C 160 130, 180 30, 320 60 S 500 30, 580 30" fill="none" stroke="#F26B1D" strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: b.progress }} transition={{ duration: 1.6, ease: 'easeInOut' }} />
                    </svg>
                    <div className="absolute bottom-0 left-0 flex items-center gap-1.5 font-mono text-xs"><MapPin size={13} className="text-primary" />{b.from}</div>
                    <div className="absolute right-0 top-0 flex items-center gap-1.5 font-mono text-xs"><MapPin size={13} className="text-[#34D399]" />{b.to}</div>
                  </div>
                  <ol className="mt-8 grid grid-cols-4 gap-2">
                    {STAGES.map((s, i) => (
                      <motion.li key={s} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.12 }} data-testid={`stage-${i}`}>
                        <div className={`h-1.5 rounded-full ${i <= b.stage ? 'bg-[#34D399]' : 'bg-white/15'}`} />
                        <div className="mt-3 flex items-center gap-1.5 text-sm">{i <= b.stage && <Check size={13} className="text-[#34D399]" />}<span className={i <= b.stage ? '' : 'text-[#F3EFE6]/40'}>{s}</span></div>
                        <div className="font-mono text-[11px] text-[#F3EFE6]/45">{b.times[i]}</div>
                      </motion.li>
                    ))}
                  </ol>
                </div>
              </div>
              <div className="flex flex-col gap-5">
                <div className="rounded-3xl border bg-card p-6">
                  <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">Your driver</div>
                  <div className="mt-4 flex items-center gap-4">
                    <div className="grid h-14 w-14 place-items-center rounded-full bg-foreground text-lg font-semibold text-background">{b.initials}</div>
                    <div className="flex-1"><div className="text-lg font-medium" data-testid="text-track-driver">{b.driver}</div><div className="flex items-center gap-1 font-mono text-xs text-muted-foreground"><Star size={12} className="fill-primary text-primary" />{b.rating}</div></div>
                    <a href={WHATSAPP} target="_blank" rel="noreferrer" data-testid="link-track-contact" className="grid h-11 w-11 place-items-center rounded-full bg-[#0E9F6E] text-white"><Phone size={17} /></a>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-3 border-t pt-5 font-mono text-sm">
                    <span className="text-muted-foreground">Vehicle</span><span className="text-right">{b.van}</span>
                    <span className="text-muted-foreground">Registration</span><span className="text-right"><span className="rounded bg-[#F5C518] px-2 py-0.5 font-semibold text-[#071330]">{b.reg}</span></span>
                  </div>
                </div>
                <div className="relative flex-1 overflow-hidden rounded-3xl border bg-card">
                  {b.stage === 3 ? (
                    <>
                      <img src={IMG('removals-crew.jpg')} alt="Navigo uniformed crew proof of delivery" className="h-full min-h-56 w-full object-cover" />
                      <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-card/90 px-3 py-1.5 font-mono text-xs backdrop-blur"><Camera size={13} /> Delivery photo · {b.times[3]}</div>
                    </>
                  ) : (
                    <div className="grid h-full min-h-56 place-items-center p-6 text-center">
                      <div><Camera className="mx-auto text-muted-foreground" /><p className="mt-3 text-sm text-muted-foreground">Your delivery photo appears here the moment {b.driver.split(' ')[0]} drops off.</p></div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
