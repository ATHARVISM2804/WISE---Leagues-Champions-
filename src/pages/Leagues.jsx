import React, { useState } from 'react';
import { 
  Layout, PageHero, Section, Spacer, Statement, SectionLabel, Chip, GlassCard, Reveal, StatCounter, ArrowUpRight, scrollToId 
} from '../components/Shared.jsx';

const GRID = "grid items-center";
const COLS = { gridTemplateColumns: "48px 1fr 44px 44px 44px 44px 60px" };

const TABLES = {
  "Premier Division": [
    ["Manchester Forge", 32, 24, 5, 3, 77],
    ["Madrid Sol", 32, 23, 6, 3, 75],
    ["Munich Nord", 32, 21, 7, 4, 70],
    ["London Vault", 32, 18, 8, 6, 62],
    ["Marseille Harbour", 32, 16, 9, 7, 57],
    ["Oslo Aurora", 32, 14, 10, 8, 52],
    ["Lisbon Atlantic", 32, 12, 9, 11, 45],
    ["Turin Granite", 32, 10, 8, 14, 38],
    ["Glasgow Iron", 32, 8, 7, 17, 31],
    ["Naples Coastal", 32, 6, 6, 20, 24],
  ],
  "Continental Cup": [
    ["Madrid Sol", 12, 10, 1, 1, 31],
    ["Manchester Forge", 12, 9, 2, 1, 29],
    ["Paris Lumière", 12, 8, 2, 2, 26],
    ["Munich Nord", 12, 7, 3, 2, 24],
    ["Milan Verde", 12, 6, 3, 3, 21],
    ["London Vault", 12, 5, 3, 4, 18],
    ["Amsterdam Canal", 12, 4, 2, 6, 14],
    ["Porto Coastal", 12, 2, 2, 8, 8],
  ],
  "Youth League": [
    ["Forge Academy", 18, 14, 2, 2, 44],
    ["Sol Cantera", 18, 13, 3, 2, 42],
    ["Nord Talent", 18, 12, 2, 4, 38],
    ["Vault Youth", 18, 10, 4, 4, 34],
    ["Aurora Next", 18, 9, 3, 6, 30],
    ["Harbour Rising", 18, 7, 4, 7, 25],
    ["Granite Future", 18, 5, 3, 10, 18],
    ["Iron Cubs", 18, 3, 2, 13, 11],
  ],
};

function HeadCell({ c, align = "center" }) {
  return <div className="font-mono text-[11px] tracking-widest text-white/40 uppercase" style={{ textAlign: align }}>{c}</div>;
}

function Row({ r, i }) {
  const [team, p, w, d, l, pts] = r;
  const top = i < 3;
  const [hover, setHover] = useState(false);
  return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      className={`${GRID} relative px-6 py-4 border-b border-white/5`} style={{ ...COLS, transition: "background .3s", background: hover ? "rgba(255,255,255,0.04)" : "transparent" }}>
      {top && <span className="absolute left-0 top-0 bottom-0 w-[2px] bg-white/70"></span>}
      <div className={`font-mono ${top ? "text-white/70" : "text-white/40"}`}>{String(i + 1).padStart(2, "0")}</div>
      <div className={`text-[15px] ${top ? "text-white" : "text-white/90"}`}>{team}</div>
      <div className="font-mono text-white/70 text-center">{p}</div>
      <div className="font-mono text-white/70 text-center">{w}</div>
      <div className="font-mono text-white/70 text-center">{d}</div>
      <div className="font-mono text-white/70 text-center">{l}</div>
      <div className="font-medium text-white text-center">{pts}</div>
    </div>
  );
}

const DIVISIONS = [
  { name: "Premier Division", season: "2025/26 SEASON", clubs: 20, matches: 380 },
  { name: "Continental Cup", season: "KNOCKOUT + GROUPS", clubs: 32, matches: 125 },
  { name: "Youth League", season: "U21 DEVELOPMENT", clubs: 16, matches: 240 },
];

function DivisionCard({ d }) {
  const [hover, setHover] = useState(false);
  return (
    <GlassCard interactive className="p-8 flex flex-col">
      <div className="text-xl font-medium text-white">{d.name}</div>
      <div className="font-mono text-[11px] tracking-widest text-white/40 uppercase mt-1">{d.season}</div>
      <div className="flex gap-10 mt-8">
        <StatCounter to={d.clubs} label="Clubs" numClass="text-[2rem]" />
        <StatCounter to={d.matches} label="Matches" numClass="text-[2rem]" />
      </div>
      <a href="#" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
        className="mt-10 inline-flex items-center gap-2 font-mono text-[12px] tracking-widest uppercase text-white/70 hover:text-white transition-colors">
        Explore league
        <ArrowUpRight className="w-4 h-4" style={{ transform: hover ? "translate(4px,-4px)" : "translate(0,0)", transition: "transform .3s" }} />
      </a>
    </GlassCard>
  );
}

export default function Leagues() {
  const [active, setActive] = useState("Premier Division");
  return (
    <Layout current="leagues">
      <React.Fragment>
        <PageHero index="01" label="LEAGUES" titleTop="Where Champions" titleBottom="Are Forged"
          paragraph="The divisions, ladders, and seasons that separate contenders from history. Track every table in real time across the WISA pyramid."
          ctaLabel="VIEW STANDINGS" onCta={() => scrollToId("standings")} />
        <Spacer />

        <Section id="standings">
          <SectionLabel index="01" name="THE TABLE" />
          <div className="flex flex-wrap gap-2 mt-8 mb-8">
            {Object.keys(TABLES).map((k) => <Chip key={k} label={k} active={active === k} onClick={() => setActive(k)} />)}
          </div>
          <GlassCard>
            <div className={`${GRID} px-6 py-4 border-b border-white/10`} style={COLS}>
              <HeadCell c="POS" align="left" />
              <HeadCell c="CLUB" align="left" />
              <HeadCell c="P" /><HeadCell c="W" /><HeadCell c="D" /><HeadCell c="L" /><HeadCell c="PTS" />
            </div>
            {TABLES[active].map((r, i) => <Reveal key={r[0]} delay={i * 0.04}><Row r={r} i={i} /></Reveal>)}
          </GlassCard>
        </Section>

        <Section>
          <SectionLabel index="02" name="DIVISIONS" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {DIVISIONS.map((d, i) => <Reveal key={d.name} delay={0.1 + i * 0.1}><DivisionCard d={d} /></Reveal>)}
          </div>
        </Section>

        <Statement>Every Fixture Is A Verdict. Across A Season, The Table Never Lies About Who Wanted It More.</Statement>
        <Spacer />
      </React.Fragment>
    </Layout>
  );
}
