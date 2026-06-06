import React, { useState } from 'react';
import { 
  Layout, PageHero, Section, Spacer, Statement, SectionLabel, GlassCard, Reveal, StatCounter, TrophyScene, Chip, scrollToId 
} from '../components/Shared.jsx';

const TROPHY_MODEL = "";

const FIXTURES = [
  { date: "12 SEP", time: "20:00", a: "Manchester Forge", b: "Madrid Sol", sa: "", sb: "", venue: "The Crucible", status: "Live" },
  { date: "15 SEP", time: "19:45", a: "Munich Nord", b: "London Vault", sa: "", sb: "", venue: "Nordpark Arena", status: "Upcoming" },
  { date: "19 SEP", time: "18:30", a: "Marseille Harbour", b: "Oslo Aurora", sa: "", sb: "", venue: "Harbour Ground", status: "Upcoming" },
  { date: "05 SEP", time: "20:00", a: "Madrid Sol", b: "Turin Granite", sa: "3", sb: "0", venue: "Estadio del Sol", status: "Final" },
  { date: "02 SEP", time: "19:45", a: "Manchester Forge", b: "Glasgow Iron", sa: "2", sb: "1", venue: "The Crucible", status: "Final" },
  { date: "29 AUG", time: "18:00", a: "London Vault", b: "Lisbon Atlantic", sa: "1", sb: "0", venue: "The Vault", status: "Final" },
];

const FILTERS = ["All", "Upcoming", "Results"];

function Pill({ status }) {
  if (status === "Live") return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest px-3 py-1 uppercase text-black bg-white">
      <span className="w-1.5 h-1.5 rounded-full bg-black wisa-pulse"></span>Live
    </span>);
  if (status === "Upcoming") return <span className="font-mono text-[10px] tracking-widest px-3 py-1 uppercase text-white/50 border border-white/15">Upcoming</span>;
  return <span className="font-mono text-[10px] tracking-widest px-3 py-1 uppercase text-white/40">Final</span>;
}

function FixtureRow({ f }) {
  const [hover, setHover] = useState(false);
  return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      className="grid grid-cols-1 md:grid-cols-[150px_1fr_220px] items-center gap-4 px-6 py-5 border-b border-white/5"
      style={{ transition: "background .3s", background: hover ? "rgba(255,255,255,0.04)" : "transparent" }}>
      <div className="font-mono text-[12px] tracking-widest text-white/50 uppercase">{f.date} · {f.time}</div>
      <div className="flex items-center justify-center gap-5">
        <span className="text-white/90 text-[15px] flex-1 text-right">{f.a}</span>
        <span className="font-mono text-white min-w-[54px] text-center">{f.sa !== "" ? `${f.sa} – ${f.sb}` : "vs"}</span>
        <span className="text-white/90 text-[15px] flex-1 text-left">{f.b}</span>
      </div>
      <div className="flex items-center justify-between md:justify-end gap-4">
        <span className="text-white/45 text-[13px]">{f.venue}</span>
        <Pill status={f.status} />
      </div>
    </div>
  );
}

/* ---- bracket ---- */
const QF = [
  { a: "Forge", sa: 2, b: "Iron", sb: 1 },
  { a: "Sol", sa: 3, b: "Granite", sb: 0 },
  { a: "Nord", sa: 1, b: "Harbour", sb: 0 },
  { a: "Vault", sa: 1, b: "Atlantic", sb: 0 },
];
const SF = [
  { a: "Forge", sa: 2, b: "Sol", sb: 1 },
  { a: "Vault", sa: 1, b: "Nord", sb: 0 },
];
const FINAL = [{ a: "Forge", sa: 2, b: "Vault", sb: 1 }];

function Match({ m, stub }) {
  const aWin = m.sa > m.sb;
  const Side = ({ name, score, win }) => (
    <div className="flex items-center justify-between gap-4">
      <span className={`text-[14px] ${win ? "text-white" : "text-white/40"}`}>{name}</span>
      <span className={`font-mono text-[13px] ${win ? "text-white" : "text-white/40"}`}>{score}</span>
    </div>
  );
  return (
    <div className="relative">
      <GlassCard className="p-4 flex flex-col gap-2">
        <Side name={m.a} score={m.sa} win={aWin} />
        <div className="h-px bg-white/10"></div>
        <Side name={m.b} score={m.sb} win={!aWin} />
      </GlassCard>
      {stub && <span className="hidden lg:block absolute top-1/2 -right-4 w-4 h-px bg-white/15"></span>}
    </div>
  );
}

function Bracket() {
  return (
    <div className="overflow-x-auto">
      <div className="grid grid-cols-3 gap-8 lg:gap-10 min-w-[760px]">
        <Reveal delay={0.1}>
          <div className="flex flex-col justify-around gap-5 h-full min-w-[220px]">
            <div className="font-mono text-[10px] tracking-widest uppercase text-white/40 mb-1">Quarter Finals</div>
            {QF.map((m, i) => <Match key={i} m={m} stub />)}
          </div>
        </Reveal>
        <Reveal delay={0.25}>
          <div className="flex flex-col justify-around gap-5 h-full min-w-[220px]">
            <div className="font-mono text-[10px] tracking-widest uppercase text-white/40 mb-1">Semi Finals</div>
            {SF.map((m, i) => <Match key={i} m={m} stub />)}
          </div>
        </Reveal>
        <Reveal delay={0.4}>
          <div className="flex flex-col justify-center gap-5 h-full min-w-[220px]">
            <div className="font-mono text-[10px] tracking-widest uppercase text-white/40 mb-1">Final</div>
            {FINAL.map((m, i) => <Match key={i} m={m} />)}
            <div className="font-mono text-[10px] tracking-widest uppercase text-white/50 mt-1">Champions · Forge</div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

export default function Competitions() {
  const [filter, setFilter] = useState("All");
  const shown = FIXTURES.filter((f) =>
    filter === "All" ? true : filter === "Upcoming" ? f.status !== "Final" : f.status === "Final");
  return (
    <Layout current="competitions">
      <React.Fragment>
        <PageHero index="04" label="COMPETITIONS" titleTop="The Road" titleBottom="To Silverware"
          paragraph="Group stages, knockouts, and one night under the lights that decides everything. Follow every fixture on the path to the final."
          ctaLabel="VIEW FIXTURES" onCta={() => scrollToId("fixtures")} />
        <Spacer />

        <Section id="fixtures">
          <SectionLabel index="01" name="FIXTURES" />
          <div className="flex flex-wrap gap-2 mt-8 mb-8">
            {FILTERS.map((f) => <Chip key={f} label={f} active={filter === f} onClick={() => setFilter(f)} />)}
          </div>
          <GlassCard>
            {shown.map((f, i) => <Reveal key={f.a + f.date} delay={i * 0.05}><FixtureRow f={f} /></Reveal>)}
          </GlassCard>
        </Section>

        <Section>
          <SectionLabel index="02" name="THE BRACKET" />
          <div className="mt-10"><Bracket /></div>
        </Section>

        <Section>
          <SectionLabel index="03" name="THE PRIZE" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mt-8">
            <Reveal delay={0.1}>
              <GlassCard className="p-3">
                <div className="relative w-full overflow-hidden" style={{ height: "clamp(320px,40vw,520px)" }}>
                  <TrophyScene />
                </div>
              </GlassCard>
            </Reveal>
            <Reveal delay={0.2}>
              <div>
                <p className="text-[clamp(1.25rem,2vw,1.75rem)] text-white/85 leading-snug">One trophy. Nineteen editions of history pressed into silver, lifted by the very few who refused to lose.</p>
                <div className="flex gap-12 mt-10">
                  <StatCounter to={19} label="Editions" />
                  <StatCounter to={14} label="Champions Crowned" />
                </div>
              </div>
            </Reveal>
          </div>
        </Section>

        <Statement>Two Teams Walk Out. One Lifts It. The Other Remembers It Forever.</Statement>
        <Spacer />
      </React.Fragment>
    </Layout>
  );
}
