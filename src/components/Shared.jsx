import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
/* ================================================================
   WISA — shared component library
   Exposes components on window for every page's inline script.
   Requires (loaded before this file): React, ReactDOM, gsap, ScrollTrigger
   ================================================================ */

const HOME_VIDEO = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260521_064421_279656fd-e76f-40a0-8fed-7456d4f7715a.mp4';
const EASE = "cubic-bezier(0.16,1,0.3,1)";

/* ---- smooth scroll-to helper (no scrollIntoView) ---- */
function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = window.scrollY + el.getBoundingClientRect().top - 80;
  window.scrollTo({ top, behavior: "smooth" });
}

/* ================================================================
   Icons + mark
   ================================================================ */
function WisaLogo({ style, className = "" }) {
  return <div className={`wisa-mark ${className}`} style={style} aria-label="WISA">WISA</div>;
}

function Globe({ className = "", style }) {
  return (
    <svg width="71" height="43" viewBox="0 0 71 43" className={className} style={style}
      fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke">
      <circle cx="35.5" cy="21.5" r="20" />
      <line x1="35.5" y1="1.5" x2="35.5" y2="41.5" />
      <ellipse cx="35.5" cy="21.5" rx="7" ry="20" />
      <ellipse cx="35.5" cy="21.5" rx="14" ry="20" />
      <line x1="15.5" y1="21.5" x2="55.5" y2="21.5" />
      <ellipse cx="35.5" cy="21.5" rx="20" ry="7" />
      <ellipse cx="35.5" cy="21.5" rx="20" ry="14" />
    </svg>
  );
}

function ArrowRight({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
    </svg>
  );
}
function ArrowUpRight({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7" /><path d="M7 7h10v10" />
    </svg>
  );
}
function Check({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

/* ================================================================
   Reveal — viewport fade-in
   ================================================================ */
function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } });
    }, { rootMargin: "-50px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={{
      opacity: shown ? 1 : 0,
      transform: shown ? "translateY(0)" : "translateY(30px)",
      transition: `opacity 0.8s ${EASE} ${delay}s, transform 0.8s ${EASE} ${delay}s`,
      willChange: "opacity, transform",
    }}>{children}</div>
  );
}

/* ================================================================
   NavItem — vertical text fly on hover, routes via href
   ================================================================ */
function NavItem({ label, to = "#", active = false }) {
  const [cycle, setCycle] = useState(0);
  const bump = () => setCycle((c) => c + 1);
  return (
    <Link to={to} onMouseEnter={bump} onMouseLeave={bump}
      className="relative overflow-hidden group flex items-center justify-center py-1 select-none">
      {cycle === 0 ? (
        <span className={`${active ? "text-white" : "text-white/64"} group-hover:text-white transition-colors duration-300`}>{label}</span>
      ) : (
        <span className="relative block">
          <span key={`out-${cycle}`} className="block animate-fly-out-up text-white">{label}</span>
          <span key={`in-${cycle}`} className="absolute inset-0 block animate-fly-in-up text-white">{label}</span>
        </span>
      )}
    </Link>
  );
}

/* ================================================================
   ArrowFly + ArrowButton
   ================================================================ */
function ArrowFly({ cycle, className }) {
  return (
    <span className="relative block w-5 h-5">
      {cycle === 0 ? (
        <ArrowRight className={`w-5 h-5 ${className}`} />
      ) : (
        <React.Fragment>
          <ArrowRight key={`ao-${cycle}`} className={`w-5 h-5 animate-fly-out ${className}`} />
          <ArrowRight key={`ai-${cycle}`} className={`w-5 h-5 absolute inset-0 animate-fly-in ${className}`} />
        </React.Fragment>
      )}
    </span>
  );
}

function ArrowButton({ label, variant = "glass", onClick, to }) {
  const [cycle, setCycle] = useState(0);
  const bump = () => setCycle((c) => c + 1);
  const textPad = variant === "glass" ? "px-8 py-5" : "px-7 py-4";
  const bg = variant === "solid"
    ? "bg-white text-black group-hover:bg-gray-200"
    : variant === "dark"
      ? "bg-black text-white group-hover:bg-neutral-800"
      : "bg-white/8 backdrop-blur-[80px] text-white/90 group-hover:bg-white group-hover:text-black";
  const arrowColor = variant === "solid" ? "text-black" : variant === "dark" ? "text-white" : "text-white group-hover:text-black";
  const inner = (
    <React.Fragment>
      <div className={`${textPad} ${bg} transition-colors duration-300 flex items-center`}>
        <span className="font-mono text-[12px] tracking-[-0.01em] whitespace-nowrap">{label}</span>
      </div>
      <div className={`px-6 ${bg} transition-colors duration-300 flex items-center justify-center overflow-hidden`}>
        <ArrowFly cycle={cycle} className={`${arrowColor} transition-colors duration-300`} />
      </div>
    </React.Fragment>
  );
  const cls = "flex items-stretch gap-1 group cursor-pointer pointer-events-auto w-fit";
  if (to) return <Link to={to} onMouseEnter={bump} onMouseLeave={bump} className={cls}>{inner}</Link>;
  return <button onMouseEnter={bump} onMouseLeave={bump} onClick={onClick} className={cls}>{inner}</button>;
}

/* ================================================================
   SectionLabel — mono eyebrow:  01 ── LEAGUES
   ================================================================ */
function SectionLabel({ index, name }) {
  return (
    <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-white/45 flex items-center gap-4">
      <span>{index}</span>
      <span className="w-8 h-px bg-white/30"></span>
      <span>{name}</span>
    </div>
  );
}

/* ================================================================
   GlassCard
   ================================================================ */
function GlassCard({ children, interactive = false, className = "", style = {}, onMouseEnter, onMouseLeave }) {
  const [hover, setHover] = useState(false);
  const base = {
    backgroundColor: interactive && hover ? "rgba(26,26,26,0.65)" : "rgba(26,26,26,0.5)",
    backdropFilter: "blur(80px)", WebkitBackdropFilter: "blur(80px)",
    border: `1px solid ${interactive && hover ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.1)"}`,
    borderRadius: 0,
    transition: "background 0.4s cubic-bezier(0.4,0,0.2,1), border-color 0.4s cubic-bezier(0.4,0,0.2,1)",
    ...style,
  };
  return (
    <div className={className} style={base}
      onMouseEnter={(e) => { if (interactive) setHover(true); onMouseEnter && onMouseEnter(e); }}
      onMouseLeave={(e) => { if (interactive) setHover(false); onMouseLeave && onMouseLeave(e); }}>
      {children}
    </div>
  );
}

/* ================================================================
   StatCounter — counts up when scrolled into view
   ================================================================ */
function easeOutExpo(t) { return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); }

function StatCounter({ to, label, prefix = "", suffix = "", comma = false, numClass = "", duration = 2 }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf, started = false;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started) {
          started = true; io.disconnect();
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min(1, (now - start) / (duration * 1000));
            setVal(Math.round(easeOutExpo(p) * to));
            if (p < 1) raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);
        }
      });
    }, { rootMargin: "-80px" });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, duration]);
  const display = comma ? val.toLocaleString("en-US") : String(val);
  return (
    <div ref={ref}>
      <div className={`font-mono font-medium text-white ${numClass}`}
        style={numClass ? {} : { fontSize: "clamp(2rem,4vw,3.25rem)", lineHeight: 1 }}>
        {prefix}{display}{suffix}
      </div>
      {label && <div className="font-mono text-[11px] tracking-widest uppercase text-white/45 mt-3">{label}</div>}
    </div>
  );
}

/* ================================================================
   ScrollReveal — GSAP word-by-word
   ================================================================ */
function ScrollReveal({
  children, enableBlur = true, baseOpacity = 0.1, baseRotation = 3, blurStrength = 4,
  containerClassName = "", textClassName = "", rotationEnd = "bottom bottom", wordAnimationEnd = "bottom bottom",
}) {
  const containerRef = useRef(null);
  const splitText = useMemo(() => {
    const text = typeof children === "string" ? children : "";
    return text.split(/(\s+)/).map((w, i) => /^\s+$/.test(w) ? w : <span className="word" key={i}>{w}</span>);
  }, [children]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !window.gsap) return;
    const triggers = [];
    const rot = gsap.fromTo(el, { transformOrigin: "0% 50%", rotate: baseRotation },
      { ease: "none", rotate: 0, scrollTrigger: { trigger: el, scrub: true, start: "top bottom", end: rotationEnd } });
    triggers.push(rot.scrollTrigger);
    const words = el.querySelectorAll(".word");
    const op = gsap.fromTo(words, { opacity: baseOpacity },
      { ease: "none", opacity: 1, stagger: 0.05, scrollTrigger: { trigger: el, scrub: true, start: "top bottom-=20%", end: wordAnimationEnd } });
    triggers.push(op.scrollTrigger);
    if (enableBlur) {
      const bl = gsap.fromTo(words, { filter: `blur(${blurStrength}px)` },
        { ease: "none", filter: "blur(0px)", stagger: 0.05, scrollTrigger: { trigger: el, scrub: true, start: "top bottom-=20%", end: wordAnimationEnd } });
      triggers.push(bl.scrollTrigger);
    }
    return () => triggers.forEach((t) => t && t.kill());
  }, [baseOpacity, baseRotation, blurStrength, enableBlur, rotationEnd, wordAnimationEnd, children]);

  return (
    <h2 ref={containerRef} className={`scroll-reveal ${containerClassName}`}>
      <p className={`scroll-reveal-text ${textClassName}`}>{splitText}</p>
    </h2>
  );
}

/* ================================================================
   ModelStage — model-viewer if URL given, else honest placeholder
   ================================================================ */
function ModelStage({ modelUrl = "", label = "3D MODEL", height = "clamp(340px,42vw,560px)" }) {
  if (modelUrl) {
    return React.createElement("model-viewer", {
      src: modelUrl, "camera-controls": "", "auto-rotate": "",
      "shadow-intensity": "1", exposure: "0.9",
      style: { width: "100%", height, background: "transparent" },
    });
  }
  return (
    <div className="wisa-placeholder w-full flex flex-col items-center justify-center gap-3" style={{ height }}>
      <Globe className="text-white/25 w-[88px] h-auto" />
      <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/35">{label}</div>
      <div className="font-mono text-[9px] tracking-[0.15em] uppercase text-white/20">drop .glb to activate</div>
    </div>
  );
}

/* ================================================================
   MediaPlaceholder — striped frame with label (gallery / film)
   ================================================================ */
function MediaPlaceholder({ label = "FILM", className = "", style = {} }) {
  return (
    <div className={`wisa-placeholder w-full h-full flex items-center justify-center ${className}`} style={style}>
      <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/30">{label}</div>
    </div>
  );
}

/* ================================================================
   StadiumScene — cinematic CSS floodlit-venue art (4:5 frame)
   ================================================================ */
function StadiumScene({ rgb = "255,255,255", gx = 50, peak = 0.22 }) {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: "#07090c" }}>
      {/* sky / upper falloff */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,#0c0f15 0%,#07090c 62%)" }}></div>
      {/* crowd speckle in the stands */}
      <div className="absolute inset-0" style={{
        backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.55) 0.5px, transparent 0.8px)",
        backgroundSize: "7px 7px", opacity: 0.06,
        WebkitMaskImage: "linear-gradient(180deg, transparent 4%, #000 18%, #000 50%, transparent 68%)",
        maskImage: "linear-gradient(180deg, transparent 4%, #000 18%, #000 50%, transparent 68%)"
      }}></div>
      {/* floodlight wash */}
      <div className="absolute inset-0" style={{
        background: `radial-gradient(72% 56% at ${gx}% 0%, rgba(${rgb},${peak}) 0%, rgba(${rgb},0) 68%)`
      }}></div>
      {/* bright core */}
      <div className="absolute" style={{
        left: `${gx}%`, top: "-8%", width: "40%", height: "32%", transform: "translateX(-50%)",
        background: `radial-gradient(closest-side, rgba(${rgb},${peak + 0.2}), rgba(${rgb},0))`, filter: "blur(8px)"
      }}></div>
      {/* soft light shaft */}
      <div className="absolute inset-0" style={{
        background: `linear-gradient(176deg, rgba(${rgb},0.10) 0%, rgba(${rgb},0) 42%)`,
        mixBlendMode: "screen", opacity: 0.6
      }}></div>
      {/* pitch (perspective trapezoid + yard lines) */}
      <div className="absolute left-0 right-0 bottom-0" style={{
        height: "30%", clipPath: "polygon(20% 0,80% 0,100% 100%,0 100%)",
        background: "linear-gradient(180deg, rgba(46,150,90,0) 0%, rgba(46,150,90,0.32) 55%, rgba(38,128,78,0.18) 100%)"
      }}>
        <div className="absolute inset-0" style={{
          backgroundImage: "repeating-linear-gradient(180deg, rgba(255,255,255,0.07) 0 1px, transparent 1px 22%)"
        }}></div>
      </div>
      {/* vignette */}
      <div className="absolute inset-0" style={{ boxShadow: "inset 0 0 130px 12px rgba(0,0,0,0.85)" }}></div>
    </div>
  );
}

/* ================================================================
   TrophyScene — spotlit-prize CSS art (landscape frame)
   ================================================================ */
function TrophyScene() {
  const gold = "255,228,176";
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: "#060708" }}>
      {/* top spotlight */}
      <div className="absolute inset-0" style={{
        background: `radial-gradient(46% 62% at 50% -8%, rgba(${gold},0.30) 0%, rgba(${gold},0) 62%)`
      }}></div>
      {/* light column (gleaming object) */}
      <div className="absolute" style={{
        left: "50%", top: "8%", width: "10%", height: "62%", transform: "translateX(-50%)",
        background: `linear-gradient(180deg, rgba(${gold},0.55) 0%, rgba(${gold},0.14) 45%, rgba(${gold},0) 100%)`,
        filter: "blur(7px)", opacity: 0.7
      }}></div>
      {/* floor light pool */}
      <div className="absolute left-1/2 bottom-[14%]" style={{
        width: "58%", height: "20%", transform: "translateX(-50%)",
        background: `radial-gradient(closest-side, rgba(${gold},0.16), rgba(${gold},0))`, filter: "blur(6px)"
      }}></div>
      {/* floor line + reflection */}
      <div className="absolute left-0 right-0" style={{ bottom: "26%", height: "1px", background: "rgba(255,255,255,0.08)" }}></div>
      <div className="absolute left-0 right-0 bottom-0" style={{
        height: "26%", background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(0,0,0,0))"
      }}></div>
      {/* vignette */}
      <div className="absolute inset-0" style={{ boxShadow: "inset 0 0 150px 16px rgba(0,0,0,0.88)" }}></div>
    </div>
  );
}

/* ================================================================
   Chip — selector / filter
   ================================================================ */
function Chip({ label, active, onClick }) {
  return (
    <button onClick={onClick}
      className={`font-mono text-[12px] tracking-[-0.01em] px-5 py-3 transition-colors duration-300 ${active ? "bg-white text-black" : "bg-white/8 text-white/60 hover:text-white"}`}>
      {label}
    </button>
  );
}

/* ================================================================
   Header
   ================================================================ */
const NAV = [
  { label: "LEAGUES", to: "/leagues", key: "leagues" },
  { label: "STADIUMS", to: "/stadiums", key: "stadiums" },
  { label: "TRAINING", to: "/training", key: "training" },
  { label: "COMPETITIONS", to: "/competitions", key: "competitions" },
  { label: "TICKETS", to: "/tickets", key: "tickets" },
];

function Header({ headerY, entered, current }) {
  return (
    <header className="fixed top-0 left-1/2 z-20 w-[90%] flex items-center justify-between pointer-events-auto py-4 md:py-6 lg:py-8"
      style={{ transform: `translateX(-50%) translateY(${headerY}px)` }}>
      <div style={{
        opacity: entered ? 1 : 0,
        transform: entered ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.8s ${EASE}, transform 0.8s ${EASE}`,
        width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <Link to="/" className="pointer-events-auto"><WisaLogo className="text-white text-[18px]" /></Link>
        <div className="hidden lg:flex items-stretch bg-[#1A1A1A]/40 backdrop-blur-[80px]">
          <div className="flex items-center justify-between px-6 font-mono text-xs tracking-[-0.01em] w-[480px]">
            {NAV.map((n) => <NavItem key={n.key} label={n.label} to={n.to} active={current === n.key} />)}
          </div>
          <Link to="/tickets" className="bg-white text-black px-6 py-5 font-mono text-xs leading-4 font-bold tracking-[-0.01em] hover:bg-gray-200 transition-colors w-[148px] flex items-center justify-center">
            BUY MATCH PASS
          </Link>
        </div>
        <Link to="/tickets" className="lg:hidden bg-white text-black px-4 py-3 font-mono text-[11px] font-bold tracking-[-0.01em]">
          MATCH PASS
        </Link>
      </div>
    </header>
  );
}

/* ================================================================
   Footer content (Layout wraps it with screen3Ref)
   ================================================================ */
function FooterCol({ title, links }) {
  return (
    <div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.1em", color: "rgba(255,255,255,0.3)", marginBottom: 18 }}>{title}</div>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        {links.map((l) => (
          <li key={l.label}>
            <Link to={l.to || "#"} style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", textDecoration: "none", transition: "color .25s" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}>{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterContent() {
  return (
    <div style={{ width: "90%", margin: "0 auto", paddingBottom: 64 }}>
      <div style={{
        backgroundColor: "rgba(26,26,26,0.6)", backdropFilter: "blur(80px)", WebkitBackdropFilter: "blur(80px)",
        border: "1px solid rgba(255,255,255,0.1)", padding: "clamp(32px, 4vw, 64px)",
      }}>
        <div style={{
          display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 40,
          borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "clamp(48px, 4vw, 80px)",
        }}>
          <h2 style={{ margin: 0, fontSize: "clamp(2rem, 4.5vw, 3.5rem)", fontWeight: 500, letterSpacing: "-0.02em", lineHeight: 1.05, color: "#fff" }}>
            Ready To Score<br />Your Winning Season?
          </h2>
          <ArrowButton label="START YOUR SEASONS" variant="solid" to="/tickets" />
        </div>
        <div style={{
          paddingTop: "clamp(48px, 4vw, 64px)", display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "clamp(32px, 3vw, 48px)",
        }}>
          <div>
            <WisaLogo className="text-white text-[14px]" style={{ height: 14 }} />
            <p style={{ marginTop: 16, fontSize: 13, color: "rgba(255,255,255,0.4)", maxWidth: 220, lineHeight: 1.55 }}>
              Advanced preparation for world-class football teams. Bringing the trophy closer to your cabinet.
            </p>
          </div>
          <FooterCol title="COMPANY" links={[{ label: "About" }, { label: "Rosters" }, { label: "Press" }, { label: "Contact" }]} />
          <FooterCol title="SERVICES" links={[{ label: "Coaching", to: "/training" }, { label: "Training Camp", to: "/training" }, { label: "Fitness", to: "/training" }, { label: "Tryout", to: "/training" }]} />
          <FooterCol title="CONNECT" links={[{ label: "LinkedIn" }, { label: "X / Twitter" }, { label: "YouTube" }, { label: "Newsletter" }]} />
        </div>
        <div style={{ marginTop: 56, paddingTop: 32, borderTop: "1px solid rgba(255,255,255,0.1)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 16 }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "rgba(255,255,255,0.25)", letterSpacing: "0.1em" }}>2026 WISA. ALL RIGHTS RESERVED.</span>
          <div style={{ display: "flex", gap: 24 }}>
            {["PRIVACY", "TERMS"].map((l) => (
              <Link key={l} to="#" style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "rgba(255,255,255,0.25)", letterSpacing: "0.1em", textDecoration: "none" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.25)")}>{l}</Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================================================================
   LoadingScreen
   ================================================================ */
function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center">
      <div className="text-[10px] font-mono tracking-widest mb-4 text-white/50">LOADING</div>
      <div className="w-64 h-[1px] bg-white/10 mt-8 overflow-hidden">
        <div className="h-full bg-white w-1/3 animate-pulse"></div>
      </div>
    </div>
  );
}

/* ================================================================
   Layout — persistent chrome + scroll-scrubbed video, renders children
   ================================================================ */
function Layout({ children, videoUrl = HOME_VIDEO, current = "" }) {
  const videoRef = useRef(null);
  const screen3Ref = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [headerY, setHeaderY] = useState(0);
  const [entered, setEntered] = useState(false);

  useEffect(() => { const t = setTimeout(() => setEntered(true), 60); return () => clearTimeout(t); }, []);

  // video load (+ fallback)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onReady = () => setIsLoaded(true);
    video.addEventListener("canplaythrough", onReady);
    video.addEventListener("loadeddata", onReady);
    video.load();
    const fb = setTimeout(() => setIsLoaded(true), 6000);
    return () => { video.removeEventListener("canplaythrough", onReady); video.removeEventListener("loadeddata", onReady); clearTimeout(fb); };
  }, []);

  // header slide on scroll
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      let v = 0;
      if (y <= 500) v = 0; else if (y >= 800) v = -150; else v = ((y - 500) / 300) * -150;
      setHeaderY(v);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // scroll-driven video scrub
  useEffect(() => {
    if (!isLoaded) return;
    const video = videoRef.current;
    if (!video || !video.duration) return;
    const handleScroll = () => {
      if (!screen3Ref.current || video.seeking) return;
      const rect = screen3Ref.current.getBoundingClientRect();
      const absoluteTop = window.scrollY + rect.top;
      const stopScroll = Math.max(1, absoluteTop - window.innerHeight * 0.2);
      const f = Math.max(0, Math.min(1, window.scrollY / stopScroll));
      video.currentTime = f * video.duration;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isLoaded]);

  return (
    <React.Fragment>
      <div className="fixed inset-0 z-0 bg-black overflow-hidden">
        <video ref={videoRef} src={videoUrl} muted playsInline preload="auto" crossOrigin="anonymous"
          style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", minWidth: "100%", minHeight: "100%", width: "auto", height: "auto", objectFit: "cover" }} />
      </div>
      <div className="fixed inset-0 z-0 pointer-events-none"
        style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.35) 40%, rgba(0,0,0,0.75) 100%)" }}></div>

      {!isLoaded && <LoadingScreen />}

      <Header headerY={headerY} entered={entered} current={current} />

      <div className="relative z-10 pointer-events-none">
        {children}
        <div ref={screen3Ref} className="pointer-events-auto" data-screen-label="Footer">
          <FooterContent />
        </div>
      </div>
    </React.Fragment>
  );
}

/* ================================================================
   PageHero — consistent inner-page opener
   ================================================================ */
function PageHero({ index, label, titleTop, titleBottom, paragraph, ctaLabel, onCta }) {
  return (
    <section className="w-[90%] mx-auto min-h-screen flex flex-col py-8 md:py-12 lg:py-16 pb-12" data-screen-label={label}>
      <Reveal>
        <div className="pt-28 lg:pt-32 pointer-events-auto">
          <SectionLabel index={index} name={label} />
        </div>
      </Reveal>
      <div className="flex-1 w-full pointer-events-auto flex flex-col md:grid md:grid-cols-12 md:grid-rows-[1fr_auto] gap-y-8 md:gap-y-0 md:gap-x-8">
        <div className="md:row-start-2 md:col-start-1 md:col-span-8 flex items-end">
          <Reveal delay={0.2}>
            <h1 className="text-[clamp(2.5rem,6vw,5rem)] leading-[1.05] font-medium tracking-tight text-white">
              {titleTop}<br />{titleBottom}
            </h1>
          </Reveal>
        </div>
        <div className="md:row-start-1 md:col-start-8 md:col-span-5 flex flex-col justify-center items-start md:items-end text-left md:text-right">
          <Reveal delay={0.3}>
            <p className="text-[clamp(1rem,1.6vw,1.375rem)] text-white/64 leading-[1.3] max-w-[460px]">{paragraph}</p>
          </Reveal>
        </div>
        <div className="md:row-start-2 md:col-start-8 md:col-span-5 flex items-end justify-start md:justify-end">
          <Reveal delay={0.4}>
            <ArrowButton label={ctaLabel} variant="glass" onClick={onCta} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---- generic content-section wrapper ---- */
function Section({ id, children }) {
  return (
    <section id={id} className="w-[90%] mx-auto py-8 md:py-12 lg:py-16 pointer-events-auto">
      <div className="max-w-[1200px] w-full mx-auto">{children}</div>
    </section>
  );
}
function Spacer() { return <div className="h-[200px] w-full"></div>; }
function Statement({ children }) {
  return (
    <Section>
      <ScrollReveal baseRotation={3} blurStrength={4}
        textClassName="text-[clamp(2rem,4.5vw,4rem)] leading-[1.1] font-medium tracking-tight text-white w-full">
        {children}
      </ScrollReveal>
    </Section>
  );
}

/* ================================================================ */
export {
  WisaLogo, Globe, ArrowRight, ArrowUpRight, Check,
  Reveal, NavItem, ArrowFly, ArrowButton, SectionLabel, GlassCard,
  StatCounter, ScrollReveal, ModelStage, MediaPlaceholder, StadiumScene, TrophyScene, Chip,
  Header, FooterContent, FooterCol, LoadingScreen, Layout, PageHero,
  Section, Spacer, Statement, scrollToId, HOME_VIDEO,
};
