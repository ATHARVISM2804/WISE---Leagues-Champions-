import React from 'react';
import { 
  Layout, PageHero, Section, Spacer, Statement, SectionLabel, GlassCard, Reveal, StatCounter, ModelStage, StadiumScene, ArrowUpRight, scrollToId 
} from '../components/Shared.jsx';

const STADIUM_MODEL = "";

const SPECS = [
  { label: "Capacity", counter: 62400 },
  { label: "Opened", value: "2019" },
  { label: "Pitch", value: "105 x 68 m" },
  { label: "Roof", value: "Retractable" },
  { label: "Surface", value: "Hybrid GrassMaster" },
];

const VENUES = [
  { id: "venue-crucible", name: "The Crucible", city: "Manchester", cap: "62,400", rgb: "210,224,255", gx: 50 },
  { id: "venue-sol", name: "Estadio del Sol", city: "Madrid", cap: "71,800", rgb: "255,226,188", gx: 70 },
  { id: "venue-nordpark", name: "Nordpark Arena", city: "Munich", cap: "58,200", rgb: "200,214,238", gx: 32 },
  { id: "venue-harbour", name: "Harbour Ground", city: "Marseille", cap: "54,600", rgb: "224,236,255", gx: 60 },
  { id: "venue-vault", name: "The Vault", city: "London", cap: "60,100", rgb: "208,214,226", gx: 44 },
  { id: "venue-aurora", name: "Aurora Stadium", city: "Oslo", cap: "44,900", rgb: "188,255,228", gx: 50 },
];

function SpecRow({ s }) {
  return (
    <div className="flex justify-between items-center border-b border-white/10 py-4">
      <span className="font-mono text-[11px] tracking-widest text-white/40 uppercase">{s.label}</span>
      {s.counter
        ? <StatCounter to={s.counter} comma numClass="text-[15px] font-mono text-white/90" />
        : <span className="text-white/90 text-[15px]">{s.value}</span>}
    </div>
  );
}

function VenueCard({ v }) {
  return (
    <GlassCard interactive className="group p-0 overflow-hidden flex flex-col cursor-pointer">
      <div className="relative aspect-[4/5] overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-[800ms] ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.06]">
          <StadiumScene rgb={v.rgb} gx={v.gx} />
        </div>
        <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.7) 100%)" }}></div>
        <div className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center bg-white/10 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <ArrowUpRight className="w-4 h-4 text-white" />
        </div>
      </div>
      <div className="p-5 flex items-end justify-between gap-4">
        <div>
          <div className="text-lg font-medium text-white">{v.name}</div>
          <div className="font-mono text-[11px] tracking-widest text-white/50 uppercase mt-1">{v.city}</div>
        </div>
        <div className="font-mono text-white/70 text-[13px] shrink-0">{v.cap}</div>
      </div>
    </GlassCard>
  );
}

export default function Stadiums() {
  return (
    <Layout current="stadiums">
      <React.Fragment>
        <PageHero index="02" label="STADIUMS" titleTop="Cathedrals" titleBottom="Of The Game"
          paragraph="Eleven venues engineered for noise, light, and legacy. Step inside the architecture that turns ninety minutes into memory."
          ctaLabel="EXPLORE VENUES" onCta={() => scrollToId("showcase")} />
        <Spacer />

        <Section id="showcase">
          <SectionLabel index="01" name="THE BUILD" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mt-8">
            <Reveal delay={0.1}>
              <GlassCard className="p-3"><ModelStage modelUrl={STADIUM_MODEL} label="STADIUM MODEL" /></GlassCard>
            </Reveal>
            <div>
              {SPECS.map((s, i) => <Reveal key={s.label} delay={0.1 + i * 0.07}><SpecRow s={s} /></Reveal>)}
            </div>
          </div>
        </Section>

        <Section>
          <SectionLabel index="02" name="THE VENUES" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {VENUES.map((v, i) => <Reveal key={v.name} delay={(i % 3) * 0.1}><VenueCard v={v} /></Reveal>)}
          </div>
        </Section>

        <Statement>Concrete, Steel, And Eighty Thousand Voices. A Stadium Is The Only Building That Breathes.</Statement>
        <Spacer />
      </React.Fragment>
    </Layout>
  );
}
