import React from 'react';
import { 
  Layout, Reveal, ArrowButton, ScrollReveal, Globe, WisaLogo, Section, Spacer
} from '../components/Shared.jsx';

export default function Home() {
  return (
    <Layout current="">
      <React.Fragment>
        {/* ===== Hero ===== */}
        <section className="w-[90%] mx-auto h-screen flex flex-col py-8 md:py-12 lg:py-16 pb-12" data-screen-label="Hero">
          <div className="flex-1 w-full pointer-events-auto flex flex-col md:grid md:grid-cols-12 md:grid-rows-[1fr_auto] gap-y-8 md:gap-y-0 md:gap-x-8">
            <div className="md:row-start-2 md:col-start-1 md:col-span-8 flex items-end">
              <Reveal delay={0.2}>
                <h1 className="text-[clamp(2.5rem,6vw,5rem)] leading-[1.05] font-medium tracking-tight text-white md:whitespace-nowrap">
                  Championing<br />The Pitch Of Legends
                </h1>
              </Reveal>
            </div>
            <div className="md:row-start-1 md:col-start-8 md:col-span-5 flex flex-col justify-center items-start md:items-end text-left md:text-right">
              <Reveal delay={0.3}>
                <p className="text-[clamp(1rem,1.6vw,1.375rem)] text-white/64 leading-[1.3] font-normal max-w-[460px] relative -top-[40px] md:-top-[90px]">
                  Advanced preparation and training of world-class football teams for leagues, tournaments, and trophies. <span className="font-semibold text-white">We bring the trophy closer to your cabinet.</span>
                </p>
              </Reveal>
            </div>
            <div className="md:row-start-2 md:col-start-8 md:col-span-5 flex items-end justify-start md:justify-end">
              <Reveal delay={0.4}>
                <ArrowButton label="EXPLORE OUR STADIUMS" variant="glass" to="/stadiums" />
              </Reveal>
            </div>
          </div>
        </section>

        <Spacer />

        {/* ===== ScrollReveal + 3 columns ===== */}
        <Section>
          <ScrollReveal baseOpacity={0.1} enableBlur={true} baseRotation={3} blurStrength={4}
            textClassName="text-[clamp(2rem,4.5vw,4rem)] leading-[1.1] font-medium tracking-tight text-white w-full">
            Complete Football Programs For Professional Player Development. We Build The Foundations For Next-Generation Strikers, Midfielders, And Star Defenders.
          </ScrollReveal>

          <div className="mt-24 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
            <div className="md:col-span-4">
              <Reveal delay={0.1}>
                <div className="flex items-center gap-4">
                  <Globe className="text-white/80 w-[71px] h-auto" />
                  <WisaLogo className="text-white h-[18px] text-[15px]" />
                </div>
                <p className="mt-6 text-[11px] font-mono tracking-widest text-white/60 uppercase leading-relaxed">Winning the future on pitch</p>
              </Reveal>
            </div>
            <div className="md:col-span-4">
              <Reveal delay={0.2}>
                <h3 className="text-xl font-medium text-white">Performance Analytics / Facilities</h3>
                <p className="mt-4 text-[15px] text-white/80 leading-relaxed">Real-time metrics across every training block — load, recovery, and output mapped to elite benchmarks inside world-class facilities built for marginal gains.</p>
              </Reveal>
            </div>
            <div className="md:col-span-4">
              <Reveal delay={0.3}>
                <h3 className="text-xl font-medium text-white">Matchday Premium / Fan Experiences!</h3>
                <p className="mt-4 text-[15px] text-white/80 leading-relaxed">Premium matchday operations and immersive fan experiences engineered to fill stadiums and turn every fixture into an event worth the trophy.</p>
              </Reveal>
            </div>
          </div>
        </Section>

        <Spacer />
      </React.Fragment>
    </Layout>
  );
}
