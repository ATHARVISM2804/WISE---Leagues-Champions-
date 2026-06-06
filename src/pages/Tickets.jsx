import React, { useState } from 'react';
import { 
  Layout, PageHero, Section, Spacer, Statement, SectionLabel, GlassCard, Reveal, ArrowButton, Check, scrollToId 
} from '../components/Shared.jsx';

const PASSES = [
  { name: "GENERAL", price: "£45", note: "per match", feats: ["Standard seating", "Concourse access", "Matchday programme"], vip: false },
  { name: "PREMIUM", price: "£120", note: "per match", feats: ["Centre-line seating", "Padded seats", "Lounge access", "Priority entry"], vip: false },
  { name: "VIP", price: "£340", note: "per match", feats: ["Halfway-line box", "Fine dining", "Player meet & greet", "Valet parking", "Trophy-side view"], vip: true },
  { name: "SEASON", price: "£900", note: "full season", feats: ["Every home fixture", "Reserved seat", "Cup priority", "10% club store"], vip: false },
];

function PassCard({ p }) {
  const [hover, setHover] = useState(false);
  const inv = p.vip && hover;
  const txt = inv ? "text-black" : "text-white";
  const sub = inv ? "text-black/60" : "text-white/45";
  return (
    <GlassCard interactive={!p.vip} className="p-8 flex flex-col"
      style={p.vip ? { backgroundColor: inv ? "#fff" : "rgba(26,26,26,0.5)", border: `1px solid ${inv ? "#fff" : "rgba(255,255,255,0.25)"}`, transition: "background .4s cubic-bezier(0.4,0,0.2,1), border-color .4s" } : {}}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className={`font-mono text-[11px] tracking-widest uppercase ${sub}`}>{p.name}</div>
      <div className={`font-mono mt-4 ${txt}`} style={{ fontSize: "clamp(1.75rem,3vw,2.5rem)", lineHeight: 1 }}>{p.price}</div>
      <div className={`font-mono text-[12px] mt-1 ${sub}`}>{p.note}</div>
      <ul className="mt-7 flex flex-col gap-3 flex-1">
        {p.feats.map((f) => (
          <li key={f} className={`flex items-center gap-3 text-[14px] ${inv ? "text-black/75" : "text-white/70"}`}>
            <Check className={`w-4 h-4 shrink-0 ${inv ? "text-black/50" : "text-white/50"}`} />{f}
          </li>
        ))}
      </ul>
      <div className="mt-8"><ArrowButton label="SELECT" variant={inv ? "dark" : "glass"} to="#" /></div>
    </GlassCard>
  );
}

const NEXT = [
  { date: "12 SEP", time: "20:00", m: "Manchester Forge vs Madrid Sol", venue: "The Crucible · Manchester" },
  { date: "15 SEP", time: "19:45", m: "Munich Nord vs London Vault", venue: "Nordpark Arena · Munich" },
  { date: "19 SEP", time: "18:30", m: "Marseille Harbour vs Oslo Aurora", venue: "Harbour Ground · Marseille" },
  { date: "26 SEP", time: "20:00", m: "Madrid Sol vs Manchester Forge", venue: "Estadio del Sol · Madrid" },
];

function FixtureBuy({ f }) {
  return (
    <GlassCard interactive className="p-6 flex flex-col gap-4">
      <div className="font-mono text-white/50 text-[12px] tracking-widest uppercase">{f.date} · {f.time}</div>
      <div className="text-white/90 text-lg font-medium">{f.m}</div>
      <div className="text-white/45 text-[13px]">{f.venue}</div>
      <div className="mt-2"><ArrowButton label="SELECT SEATS" variant="solid" to="#" /></div>
    </GlassCard>
  );
}

/* ---- seat map ---- */
const TIERS = [
  { key: "Hospitality", price: "£340", x: 10, y: 10, w: 380, h: 280 },
  { key: "Upper", price: "£45", x: 42, y: 35, w: 316, h: 230 },
  { key: "Mid", price: "£75", x: 78, y: 63, w: 244, h: 174 },
  { key: "Lower", price: "£120", x: 114, y: 92, w: 172, h: 116 },
];
const SWATCH = { Hospitality: "rgba(255,255,255,0.30)", Upper: "rgba(255,255,255,0.10)", Mid: "rgba(255,255,255,0.14)", Lower: "rgba(255,255,255,0.20)" };

function SeatMap() {
  const [hov, setHov] = useState(null);
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6 items-start mt-8">
      <GlassCard className="p-5 relative">
        <div className="absolute top-5 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
          <div className="px-4 py-2 font-mono text-[11px] tracking-widest uppercase"
            style={{ background: "rgba(26,26,26,0.7)", border: "1px solid rgba(255,255,255,0.12)", backdropFilter: "blur(40px)" }}>
            {hov ? `${hov.key} · ${hov.price}` : "Select a tier"}
          </div>
        </div>
        <svg viewBox="0 0 400 300" className="w-full" style={{ maxHeight: 420 }}>
          {TIERS.map((t) => (
            <rect key={t.key} x={t.x} y={t.y} width={t.w} height={t.h} rx="18"
              onMouseEnter={() => setHov(t)} onMouseLeave={() => setHov(null)}
              style={{ cursor: "pointer", transition: "fill .3s",
                fill: hov && hov.key === t.key ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.08)",
                stroke: "rgba(255,255,255,0.15)", strokeWidth: 1 }} />
          ))}
          <rect x="150" y="120" width="100" height="60" rx="8"
            style={{ fill: "rgba(40,150,85,0.45)", stroke: "rgba(255,255,255,0.2)", strokeWidth: 1 }} />
          <line x1="200" y1="120" x2="200" y2="180" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
          <circle cx="200" cy="150" r="9" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
        </svg>
      </GlassCard>
      <GlassCard className="p-6">
        <div className="font-mono text-[10px] tracking-widest uppercase text-white/30 mb-5">Tiers</div>
        <ul className="flex flex-col gap-4">
          {TIERS.map((t) => (
            <li key={t.key} onMouseEnter={() => setHov(t)} onMouseLeave={() => setHov(null)}
              className="flex items-center justify-between cursor-pointer">
              <span className="flex items-center gap-3">
                <span className="w-4 h-4" style={{ background: SWATCH[t.key], border: "1px solid rgba(255,255,255,0.2)" }}></span>
                <span className="text-[14px] text-white/80">{t.key}</span>
              </span>
              <span className="font-mono text-[13px] text-white/60">{t.price}</span>
            </li>
          ))}
        </ul>
      </GlassCard>
    </div>
  );
}

export default function Tickets() {
  return (
    <Layout current="tickets">
      <React.Fragment>
        <PageHero index="05" label="TICKETS" titleTop="Claim Your" titleBottom="Place In The Stand"
          paragraph="Single match passes, premium hospitality, and full season access. Choose how close you want to be when it matters."
          ctaLabel="BUY MATCH PASS" onCta={() => scrollToId("passes")} />
        <Spacer />

        <Section id="passes">
          <SectionLabel index="01" name="PASSES" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8 items-stretch">
            {PASSES.map((p, i) => <Reveal key={p.name} delay={i * 0.08} className="flex"><PassCard p={p} /></Reveal>)}
          </div>
        </Section>

        <Section>
          <SectionLabel index="02" name="NEXT FIXTURES" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {NEXT.map((f, i) => <Reveal key={f.m} delay={(i % 2) * 0.1}><FixtureBuy f={f} /></Reveal>)}
          </div>
        </Section>

        <Section>
          <SectionLabel index="03" name="THE GROUND" />
          <SeatMap />
        </Section>

        <Statement>The Best Seat Is The One Where You Cannot Hear Yourself Think.</Statement>
        <Spacer />
      </React.Fragment>
    </Layout>
  );
}
