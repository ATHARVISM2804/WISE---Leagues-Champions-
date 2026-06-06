import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { 
  Layout, PageHero, Section, Spacer, Statement, SectionLabel, GlassCard, Reveal, StatCounter, ArrowButton, Check, scrollToId 
} from '../components/Shared.jsx';

const STEPS = [
  { i: "01", t: "Assessment", b: "Biometric and tactical baseline for every player." },
  { i: "02", t: "Conditioning", b: "Strength, speed, and recovery built to a periodised plan." },
  { i: "03", t: "Tactical", b: "Shape, pressing triggers, and set pieces drilled to instinct." },
  { i: "04", t: "Peak", b: "Load tapered so the squad arrives sharp on matchday." },
];

function MethodLine() {
  const ref = useRef(null);
  useEffect(() => {
    const path = ref.current;
    if (!path || !window.gsap) return;
    const len = path.getTotalLength();
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    const tw = gsap.to(path, { strokeDashoffset: 0, ease: "none",
      scrollTrigger: { trigger: path.closest("section"), scrub: true, start: "top 70%", end: "bottom 60%" } });
    return () => tw.scrollTrigger && tw.scrollTrigger.kill();
  }, []);
  return (
    <svg className="absolute left-0 right-0 top-[28px] w-full h-px hidden lg:block pointer-events-none" viewBox="0 0 1000 2" preserveAspectRatio="none">
      <path ref={ref} d="M125 1 L875 1" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" fill="none" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Step({ s, idx }) {
  return (
    <Reveal delay={idx * 0.12}>
      <div className="relative">
        <GlassCard className="w-14 h-14 flex items-center justify-center">
          <span className="font-mono text-white">{s.i}</span>
        </GlassCard>
        <div className="text-lg font-medium text-white mt-5">{s.t}</div>
        <div className="text-[14px] text-white/65 leading-relaxed mt-3 max-w-[220px]">{s.b}</div>
      </div>
    </Reveal>
  );
}

const TIERS = [
  { name: "ACADEMY", line: "Foundations for emerging talent.", dur: "12-week block", feats: ["Group sessions", "Baseline screening", "Tactical fundamentals", "Quarterly review"], featured: false },
  { name: "ELITE", line: "The full professional system.", dur: "Season-long", feats: ["1:1 coaching", "Full biometric suite", "Periodised conditioning", "Set-piece lab", "Match analysis"], featured: true },
  { name: "PRO", line: "Pre-tournament peaking camp.", dur: "6-week intensive", feats: ["Taper programming", "Recovery science", "Opponent modelling", "Travel readiness"], featured: false },
];

function ProgramCard({ t }) {
  return (
    <GlassCard interactive className="relative p-8 flex flex-col" style={t.featured ? { border: "1px solid rgba(255,255,255,0.25)" } : {}}>
      {t.featured && <span className="absolute top-6 right-6 font-mono text-[9px] tracking-[0.15em] uppercase text-white/50 border border-white/20 px-2 py-1 whitespace-nowrap">Most Selected</span>}
      <div className="font-mono text-[11px] tracking-widest text-white/45 uppercase">{t.name}</div>
      <div className="text-white/85 text-lg mt-3">{t.line}</div>
      <div className="text-[13px] text-white/50 font-mono mt-2">{t.dur}</div>
      <ul className="mt-7 flex flex-col gap-3 flex-1">
        {t.feats.map((f) => (
          <li key={f} className="flex items-center gap-3 text-[14px] text-white/70">
            <Check className="w-4 h-4 text-white/50 shrink-0" />{f}
          </li>
        ))}
      </ul>
      <div className="mt-8"><ArrowButton label="ENQUIRE" variant="glass" to="#" /></div>
    </GlassCard>
  );
}

const BAND = [
  { to: 4200, suffix: "+", label: "Athletes Trained" },
  { to: 84, label: "Coaches" },
  { to: 37, label: "Trophies" },
  { to: 19, label: "Years" },
];

export default function Training() {
  return (
    <Layout current="training">
      <React.Fragment>
        <PageHero index="03" label="TRAINING" titleTop="Built In" titleBottom="The Cold Hours"
          paragraph="Performance is not luck. It is a system of assessment, conditioning, and tactical repetition, run until instinct takes over. This is how we prepare a squad."
          ctaLabel="VIEW PROGRAMS" onCta={() => scrollToId("programs")} />
        <Spacer />

        <Section>
          <SectionLabel index="01" name="THE METHOD" />
          <div className="relative mt-12">
            <MethodLine />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {STEPS.map((s, i) => <Step key={s.i} s={s} idx={i} />)}
            </div>
          </div>
        </Section>

        <Section id="programs">
          <SectionLabel index="02" name="PROGRAMS" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 items-stretch">
            {TIERS.map((t, i) => <Reveal key={t.name} delay={0.1 + i * 0.1} className="flex"><ProgramCard t={t} /></Reveal>)}
          </div>
        </Section>

        <Section>
          <GlassCard className="p-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {BAND.map((b, i) => <Reveal key={b.label} delay={i * 0.1}><StatCounter to={b.to} suffix={b.suffix || ""} label={b.label} /></Reveal>)}
            </div>
          </GlassCard>
        </Section>

        <Statement>Talent Gets You Noticed. Preparation Is What Survives The Eighty Ninth Minute.</Statement>
        <Spacer />
      </React.Fragment>
    </Layout>
  );
}
