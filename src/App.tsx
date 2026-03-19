import React, { useEffect, useMemo, useRef, useState } from "react";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mql) return;
    const onChange = () => setReduced(!!mql.matches);
    onChange();
    mql.addEventListener?.("change", onChange);
    return () => mql.removeEventListener?.("change", onChange);
  }, []);
  return reduced;
}

function Reveal({
  children,
  className,
  delayMs = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setShown(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setShown(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={[
        "transition-all duration-700 ease-out",
        shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
        className ?? "",
      ].join(" ")}
    >
      {children}
    </div>
  );
}

function GlowButton({
  children,
  variant = "primary",
  onClick,
  href,
  buttonType,
  className,
  ariaLabel,
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  onClick?: () => void;
  href?: string;
  buttonType?: "button" | "submit";
  className?: string;
  ariaLabel?: string;
}) {
  const base =
    "relative inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold tracking-wide transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-lilac/50";
  const variants: Record<string, string> = {
    primary:
      "bg-gradient-to-r from-roseGold/90 via-champagne/85 to-amber/80 text-zinc-950 shadow-glow hover:shadow-[0_0_0_1px_rgba(236,200,141,0.45),0_18px_70px_rgba(241,178,187,0.22)] hover:-translate-y-0.5",
    secondary:
      "bg-white/60 text-zinc-900 ring-1 ring-white/70 hover:bg-white/75 hover:-translate-y-0.5 hover:shadow-tiny",
    ghost:
      "bg-transparent text-zinc-900 hover:bg-white/55 hover:-translate-y-0.5 ring-1 ring-white/60",
  };

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-0.5 rounded-full bg-[radial-gradient(60%_80%_at_50%_50%,rgba(255,204,189,0.55),rgba(176,140,210,0.2)_55%,rgba(0,0,0,0)_75%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full opacity-0 [mask-image:radial-gradient(circle_at_top,black,transparent_70%)]"
      />
    </>
  );

  if (href) {
    return (
      <a
        aria-label={ariaLabel}
        href={href}
        className={`group ${base} ${variants[variant]} ${className ?? ""}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      aria-label={ariaLabel}
      type={buttonType ?? "button"}
      onClick={onClick}
      className={`group ${base} ${variants[variant]} ${className ?? ""}`}
    >
      {content}
    </button>
  );
}

function HeroWireIllustration() {
  return (
    <div className="relative h-[420px] w-full max-w-[520px]">
      {/* Ambient “luminous air” */}
      <div
        aria-hidden="true"
        className="absolute -top-8 -left-16 h-72 w-72 rounded-full bg-amber/20 blur-3xl animate-glowPulse"
      />
      <div
        aria-hidden="true"
        className="absolute top-12 -right-10 h-80 w-80 rounded-full bg-lavender/25 blur-3xl animate-glowPulse [animation-delay:900ms]"
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 520 520"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="wireGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="rgba(236,200,141,0.9)" />
            <stop offset="0.55" stopColor="rgba(241,178,187,0.65)" />
            <stop offset="1" stopColor="rgba(176,140,210,0.55)" />
          </linearGradient>
          <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feColorMatrix
              type="matrix"
              values="
                1 0 0 0 0
                0 1 0 0 0
                0 0 1 0 0
                0 0 0 0.85 0
              "
              result="glow"
            />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="pulseDot" cx="50%" cy="50%" r="60%">
            <stop offset="0" stopColor="rgba(255,204,189,0.95)" />
            <stop offset="0.5" stopColor="rgba(236,200,141,0.45)" />
            <stop offset="1" stopColor="rgba(176,140,210,0)" />
          </radialGradient>
          <filter id="dotBlur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        {/* Soft orb */}
        <circle cx="350" cy="170" r="88" fill="url(#pulseDot)" opacity="0.9" className="hero-orb" />
        <circle cx="260" cy="290" r="60" fill="url(#pulseDot)" opacity="0.8" className="hero-orb hero-orb2" />

        {/* Thin pathway curves */}
        <g filter="url(#softGlow)" fill="none" stroke="url(#wireGrad)" strokeLinecap="round">
          <path
            d="M58 320 C 118 210, 158 170, 220 170 C 286 170, 310 250, 360 250 C 406 250, 430 210, 462 170"
            strokeWidth="2.2"
            strokeDasharray="7 10"
            className="hero-path hero-path1"
          />
          <path
            d="M64 220 C 140 160, 210 140, 275 155 C 340 170, 360 240, 395 270 C 430 300, 468 292, 495 275"
            strokeWidth="2"
            strokeDasharray="6 12"
            className="hero-path hero-path2"
            opacity="0.9"
          />
          <path
            d="M90 410 C 150 360, 220 360, 270 390 C 320 420, 350 450, 410 450 C 450 450, 476 430, 495 410"
            strokeWidth="2.1"
            strokeDasharray="8 11"
            className="hero-path hero-path3"
            opacity="0.85"
          />
          <path
            d="M115 120 C 160 110, 210 115, 250 140 C 290 165, 320 205, 350 215 C 395 230, 430 210, 465 190"
            strokeWidth="1.9"
            strokeDasharray="9 13"
            className="hero-path hero-path4"
            opacity="0.75"
          />
        </g>

        {/* Connection “nodes” */}
        <g>
          <circle cx="220" cy="170" r="5.6" fill="rgba(236,200,141,0.95)" filter="url(#dotBlur)" className="hero-node" />
          <circle cx="360" cy="250" r="5.2" fill="rgba(241,178,187,0.95)" filter="url(#dotBlur)" className="hero-node hero-node2" />
          <circle cx="270" cy="390" r="4.9" fill="rgba(176,140,210,0.9)" filter="url(#dotBlur)" className="hero-node hero-node3" />
        </g>
      </svg>

      {/* Frame card */}
      <div className="absolute bottom-6 left-6 right-6 rounded-3xl bg-white/45 backdrop-blur border border-white/55 shadow-softCard">
        <div className="p-5">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-amber/85 shadow-[0_0_24px_rgba(219,165,93,0.65)]" />
            <p className="text-xs font-semibold text-zinc-900/80">Energy connected</p>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-zinc-900/80">
            When support meets understanding, new pathways become learnable.
          </p>
        </div>
      </div>
    </div>
  );
}

function Icon({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-white/55 ring-1 ring-white/70 shadow-[0_18px_55px_rgba(241,178,187,0.18)] ${className ?? ""}`}
    >
      {children}
    </div>
  );
}

function SimpleIcon({
  d,
  stroke = "rgba(59, 15, 37, 0.9)",
}: {
  d: string;
  stroke?: string;
}) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={d} stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function App() {
  const navLinks = useMemo(
    () => [
      { label: "How It Works", id: "how-it-works" },
      { label: "Why Rewired", id: "why-rewired" },
      { label: "What You’ll Find", id: "what-youll-find" },
      { label: "Stories", id: "stories" },
      { label: "FAQ", id: "faq" },
    ],
    [],
  );

  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [signupDone, setSignupDone] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!signupDone) return;
    const t = window.setTimeout(() => setSignupDone(false), 5000);
    return () => window.clearTimeout(t);
  }, [signupDone]);

  return (
    <div className="min-h-screen bg-[radial-gradient(1200px_800px_at_20%_0%,rgba(241,178,187,0.18),transparent_55%),radial-gradient(1100px_700px_at_85%_15%,rgba(176,140,210,0.18),transparent_60%),linear-gradient(180deg,rgba(251,244,232,1)_0%,rgba(255,248,238,1)_55%,rgba(251,244,232,1)_100%)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white/80 focus:px-4 focus:py-2 focus:rounded-full"
      >
        Skip to content
      </a>

      {/* Background ambient orbs */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-lavender/20 blur-3xl animate-glowPulse" />
        <div className="absolute top-40 -left-24 h-72 w-72 rounded-full bg-amber/20 blur-3xl animate-glowPulse [animation-delay:900ms]" />
        <div className="absolute bottom-20 right-0 h-96 w-96 rounded-full bg-roseGold/15 blur-3xl animate-glowPulse [animation-delay:1400ms]" />
        <div className="absolute inset-0 bg-[radial-gradient(closest-side,rgba(255,204,189,0.12),transparent_70%)] opacity-60 animate-auroraDrift" />
      </div>

      <header className="fixed top-0 left-0 right-0 z-50">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="mt-3 rounded-3xl bg-cream/70 backdrop-blur border border-white/60 shadow-[0_18px_60px_rgba(84,39,66,0.09)]">
            <div className="flex items-center justify-between px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-white/55 ring-1 ring-white/65 shadow-tiny overflow-hidden">
                  <span aria-hidden="true" className="absolute -inset-2 bg-[radial-gradient(circle_at_30%_30%,rgba(236,200,141,0.9),transparent_60%),radial-gradient(circle_at_70%_70%,rgba(176,140,210,0.55),transparent_60%)] blur-[8px] animate-glowPulse" />
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="relative z-10 h-5 w-5">
                    <path
                      d="M3 12c4-6 7-6 10-3s6 3 8 0"
                      fill="none"
                      stroke="rgba(59,15,37,0.9)"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                    <path
                      d="M3 16c4-5 7-5 10-2s6 2 8-1"
                      fill="none"
                      stroke="rgba(193,154,184,0.9)"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      opacity="0.85"
                    />
                  </svg>
                </div>
                <span className="text-sm sm:text-base font-semibold tracking-wide text-zinc-900">
                  Rewired
                </span>
              </div>

              <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
                {navLinks.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => scrollToId(l.id)}
                    className="text-sm text-zinc-900/80 hover:text-zinc-900 transition-colors"
                  >
                    {l.label}
                  </button>
                ))}
                <GlowButton
                  variant="primary"
                  className="ml-2"
                  onClick={() => scrollToId("cta-form")}
                  ariaLabel="Get Started"
                >
                  Get Started
                </GlowButton>
              </nav>

              <div className="md:hidden flex items-center gap-2">
                <GlowButton
                  variant="secondary"
                  className="px-4 py-2"
                  onClick={() => scrollToId("cta-form")}
                  ariaLabel="Get Started"
                >
                  Get Started
                </GlowButton>
                <button
                  type="button"
                  aria-label="Open menu"
                  onClick={() => setMenuOpen(true)}
                  className="inline-flex items-center justify-center rounded-2xl bg-white/55 ring-1 ring-white/65 h-11 w-11 shadow-tiny"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none">
                    <path d="M4 7h16M4 12h16M4 17h16" stroke="rgba(59,15,37,0.9)" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden fixed inset-0 z-50">
            <button
              type="button"
              aria-label="Close menu"
              className="absolute inset-0 bg-black/20 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
            />
            <div className="absolute right-3 top-3 w-[92%] max-w-sm rounded-3xl bg-cream/92 backdrop-blur border border-white/70 shadow-[0_30px_120px_rgba(84,39,66,0.20)] p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-base font-semibold tracking-wide text-zinc-900">Rewired</span>
                </div>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center rounded-2xl bg-white/55 ring-1 ring-white/65 h-11 w-11 shadow-tiny"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none">
                    <path d="M6 6l12 12M18 6L6 18" stroke="rgba(59,15,37,0.9)" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              <div className="mt-4 grid gap-2">
                {navLinks.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      scrollToId(l.id);
                    }}
                    className="text-left px-4 py-3 rounded-2xl bg-white/55 ring-1 ring-white/65 hover:bg-white/70 transition-colors text-zinc-900/90"
                  >
                    {l.label}
                  </button>
                ))}
                <GlowButton variant="primary" onClick={() => scrollToId("cta-form")} ariaLabel="Get Started">
                  Get Started
                </GlowButton>
              </div>
            </div>
          </div>
        )}
      </header>

      <main id="main" className="relative pt-28">
        {/* HERO */}
        <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/55 ring-1 ring-white/70 px-3 py-1.5 shadow-tiny">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber/85 shadow-[0_0_24px_rgba(219,165,93,0.65)]" />
                  <span className="text-xs font-semibold text-zinc-900/80">
                    Private, shame-free support
                  </span>
                </div>
              </Reveal>

              <Reveal className="mt-6" delayMs={120}>
                <h1 className="font-serif text-zinc-900 tracking-tight text-4xl sm:text-5xl leading-[1.05]">
                  Change doesn&apos;t start with judgment. It starts with understanding.
                </h1>
              </Reveal>

              <Reveal className="mt-5" delayMs={220}>
                <p className="text-zinc-900/80 text-base sm:text-lg leading-relaxed max-w-xl">
                  Rewired is a secular, non-judgmental support brand for women navigating unwanted
                  pornography use or compulsive sexual behavior. In a calm, self-paced space, you
                  learn what drives the pattern, feel less alone, and build new pathways—step by
                  step, at your own rhythm.
                </p>
              </Reveal>

              <div className="mt-7 flex flex-col sm:flex-row gap-3 sm:items-center">
                <Reveal delayMs={320}>
                  <GlowButton variant="primary" onClick={() => scrollToId("cta-form")} ariaLabel="Start Free">
                    Start Free
                  </GlowButton>
                </Reveal>
                <Reveal delayMs={420} className="h-full">
                  <GlowButton variant="secondary" href="#how-it-works" ariaLabel="Learn More">
                    Learn More
                  </GlowButton>
                </Reveal>
              </div>

              <Reveal className="mt-6" delayMs={520}>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Self-understanding, not blame",
                    "Nervous-system informed resets",
                    "Language for what you&apos;re noticing",
                    "Private and self-paced",
                  ].map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/50 ring-1 ring-white/65 px-3 py-1 text-xs font-medium text-zinc-900/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delayMs={160}>
              <div className="relative">
                {/* hero subtle pulse */}
                <div
                  aria-hidden="true"
                  className="absolute -top-10 -left-10 h-56 w-56 rounded-full bg-roseGold/15 blur-3xl animate-glowPulse"
                />
                <HeroWireIllustration />
              </div>
            </Reveal>
          </div>
        </section>

        {/* TRUST BAND */}
        <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 mt-10">
          <Reveal>
            <div className="rounded-3xl bg-white/45 backdrop-blur border border-white/65 shadow-softCard">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { title: "Grounded in psychology", desc: "Behavior loops, learning, and gentle regulation." },
                  { title: "Shame-free support", desc: "A safe place to understand without moralizing." },
                  { title: "Designed for women", desc: "Practical, supportive, and privacy-forward." },
                  { title: "Private and self-paced", desc: "Move at your speed, revisit anytime." },
                ].map((item) => (
                  <div key={item.title} className="p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-white/60 last:border-r-0">
                    <h3 className="text-sm font-semibold text-zinc-900/90">{item.title}</h3>
                    <p className="mt-1 text-sm text-zinc-900/70 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="mx-auto w-full max-w-6xl px-4 sm:px-6 mt-12">
          <Reveal>
            <div className="flex items-end justify-between gap-4 flex-wrap">
              <div>
                <h2 className="font-serif text-zinc-900 text-3xl tracking-tight">
                  A gentle way to understand the loop
                </h2>
                <p className="mt-2 text-zinc-900/75 text-base max-w-2xl">
                  Healing isn&apos;t about punishment. It&apos;s about learning how patterns form—and
                  how new pathways can become more available over time.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="mt-7 grid md:grid-cols-3 gap-4">
            {[
              {
                title: "Notice what&apos;s happening",
                body: "Learn your patterns with curiosity: triggers, emotions, context, and the moment you feel pulled.",
                icon: (
                  <SimpleIcon d="M12 6v6l4 2" stroke="rgba(59,15,37,0.9)" />
                ),
              },
              {
                title: "Understand without blame",
                body: "Replace shame with clarity. See the behavior as a learned response, not a personal failure.",
                icon: <SimpleIcon d="M7 8h10M7 12h7M7 16h4" stroke="rgba(193,154,184,0.95)" />,
              },
              {
                title: "Practice nervous-system resets",
                body: "Try practical reset practices that support regulation and help the brain choose differently—gradually.",
                icon: <SimpleIcon d="M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7z" stroke="rgba(176,140,210,0.95)" />,
              },
            ].map((step, idx) => (
              <Reveal key={step.title} delayMs={idx * 90}>
                <article className="group rounded-3xl bg-white/45 backdrop-blur border border-white/65 shadow-softCard hover:shadow-softCardHover hover:-translate-y-0.5 transition-all p-6">
                  <div className="flex items-center gap-3">
                    <Icon>{step.icon}</Icon>
                    <h3 className="text-base font-semibold text-zinc-900">{step.title}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-900/75">{step.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* VALIDATION */}
        <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 mt-12">
          <Reveal>
            <div>
              <h2 className="font-serif text-zinc-900 text-3xl tracking-tight">
                If this has felt confusing, lonely, or hard to talk about — you&apos;re not the only one.
              </h2>
              <p className="mt-2 text-zinc-900/75 text-base max-w-3xl">
                Many people experience unwanted patterns that come with secrecy, stress, and self-blame.
                Rewired frames this as learned behavior you can understand—so you can build new pathways with more clarity and self-trust.
              </p>
            </div>
          </Reveal>

          <div className="mt-7 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              "Do you keep returning to habits you said you’d stop?",
              "Do you feel stuck in secrecy, stress, or self-blame?",
              "Do you feel disconnected from yourself afterward?",
              "Have you tried fixing it with willpower alone?",
              "Does this feel like a coping pattern you don’t fully understand?",
              "Do you want change without shame?",
            ].map((q, i) => (
              <Reveal key={q} delayMs={i * 90}>
                <article className="group rounded-3xl bg-white/45 backdrop-blur border border-white/65 shadow-softCard hover:shadow-softCardHover transition-all p-6">
                  <p className="text-sm font-semibold text-zinc-900/90 leading-relaxed">{q}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs font-medium text-zinc-900/60">A pattern to understand</span>
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full bg-lilac/80 shadow-[0_0_25px_rgba(176,140,210,0.55)] transition-transform duration-300 group-hover:scale-125"
                    />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-7" delayMs={100}>
            <div className="rounded-3xl bg-white/35 border border-white/60 backdrop-blur p-6 sm:p-7 shadow-[0_20px_70px_rgba(84,39,66,0.07)]">
              <p className="text-base leading-relaxed text-zinc-900/80">
                These patterns are learned responses shaped by the brain&apos;s need to cope, regulate, and survive.
                The goal isn&apos;t to punish yourself—it&apos;s to understand what your mind and body are doing, so you can practice new ways of choosing and reconnecting.
              </p>
            </div>
          </Reveal>
        </section>

        {/* WHAT IS WIRED */}
        <section id="what-is-rewired" className="mx-auto w-full max-w-6xl px-4 sm:px-6 mt-12">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <Reveal>
              <div>
                <h2 className="font-serif text-zinc-900 text-3xl tracking-tight">
                  What is Rewired?
                </h2>
                <p className="mt-3 text-zinc-900/78 text-base leading-relaxed">
                  Rewired is a private, secular, non-judgmental support experience designed to help you
                  understand behavior loops, nervous system patterns, and the ways the brain learns.
                </p>
                <p className="mt-3 text-zinc-900/78 text-base leading-relaxed">
                  Instead of moralizing, you&apos;ll explore what&apos;s driving the pattern—then practice gentle
                  reset practices that support regulation. Over time, your brain can form new pathways that feel more available.
                </p>

                <div className="mt-6 space-y-3">
                  {[
                    { t: "Healing is not about punishment.", s: "It&apos;s about understanding and practice." },
                    { t: "Patterns can be understood.", s: "Triggers, context, and coping needs." },
                    { t: "The brain can change.", s: "Neural pathways become more learnable with repetition." },
                  ].map((row) => (
                    <div key={row.t} className="rounded-3xl bg-white/40 ring-1 ring-white/60 backdrop-blur p-4">
                      <h3 className="text-sm font-semibold text-zinc-900">{row.t}</h3>
                      <p className="mt-1 text-sm text-zinc-900/70">{row.s}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={120}>
              <div className="space-y-4">
                <div className="rounded-3xl bg-white/45 backdrop-blur border border-white/65 shadow-softCard p-6">
                  <h3 className="text-base font-semibold text-zinc-900">A supportive structure</h3>
                  <p className="mt-2 text-sm text-zinc-900/75 leading-relaxed">
                    Calm prompts, practical reflection, and nervous-system informed reset practices—built for self-trust.
                  </p>
                  <div className="mt-5 grid sm:grid-cols-2 gap-3">
                    {["Curiosity-first prompts", "Self-paced learning", "Reset practice cards", "Compassionate language"].map((t) => (
                      <div key={t} className="flex items-center gap-2 text-sm text-zinc-900/75">
                        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-amber/80 shadow-[0_0_18px_rgba(219,165,93,0.55)]" />
                        <span>{t}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl bg-gradient-to-br from-roseGold/18 via-peach/12 to-lavender/18 border border-white/60 backdrop-blur shadow-softCard p-6 relative overflow-hidden">
                  <span aria-hidden="true" className="absolute -top-16 -right-12 h-56 w-56 rounded-full bg-amber/25 blur-3xl animate-glowPulse" />
                  <h3 className="text-base font-semibold text-zinc-900">Your pace is part of the work</h3>
                  <p className="mt-2 text-sm text-zinc-900/75 leading-relaxed">
                    Rewired is designed for privacy and consistency. You can revisit, slow down, and practice in a way that supports nervous-system regulation.
                  </p>
                  <div className="mt-5 flex flex-col sm:flex-row gap-3">
                    <GlowButton variant="primary" href="#what-youll-find" ariaLabel="Explore what you'll find" className="w-full sm:w-auto">
                      Explore
                    </GlowButton>
                    <GlowButton variant="secondary" href="#faq" ariaLabel="Jump to FAQ" className="w-full sm:w-auto">
                      FAQ
                    </GlowButton>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* FEATURES */}
        <section id="what-youll-find" className="mx-auto w-full max-w-6xl px-4 sm:px-6 mt-12">
          <Reveal>
            <div>
              <h2 className="font-serif text-zinc-900 text-3xl tracking-tight">What you&apos;ll find</h2>
              <p className="mt-2 text-zinc-900/75 text-base max-w-3xl">
                Premium, compassionate support designed to help you understand unwanted patterns and practice new pathways—without shame.
              </p>
            </div>
          </Reveal>

          <div className="mt-7 grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {[
              {
                title: "Guided Learning",
                body: "Learn how behavior loops form, and how understanding helps you choose differently.",
                icon: <SimpleIcon d="M4 19c2-5 6-8 8-8s6 3 8 8" stroke="rgba(59,15,37,0.9)" />,
              },
              {
                title: "Self-Reflection Tools",
                body: "Prompts that help you map triggers, feelings, context, and what you need.",
                icon: <SimpleIcon d="M7 7h10M7 12h7M7 17h4" stroke="rgba(193,154,184,0.95)" />,
              },
              {
                title: "Shame-Free Education",
                body: "Clear, psychologically informed language—so you feel safe understanding your experience.",
                icon: <SimpleIcon d="M12 2l2.5 6.5L21 11l-6.5 2.5L12 20l-2.5-6.5L3 11l6.5-2.5L12 2z" stroke="rgba(176,140,210,0.95)" />,
              },
              {
                title: "Private Support Space",
                body: "A private place to think, practice, and move forward at your own pace.",
                icon: <SimpleIcon d="M12 11c1.66 0 3-1.34 3-3S13.66 5 12 5 9 6.34 9 8s1.34 3 3 3zm-7 10a7 7 0 0 1 14 0" stroke="rgba(207,150,128,0.95)" />,
              },
              {
                title: "Expert-Informed Resources",
                body: "Built around behavior science and nervous-system regulation—carefully translated for real life.",
                icon: <SimpleIcon d="M8 12h8M8 8h8M8 16h6M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2z" stroke="rgba(219,165,93,0.95)" />,
              },
              {
                title: "Practical Reset Practices",
                body: "Gentle, doable resets that support regulation and help reduce autopilot moments.",
                icon: <SimpleIcon d="M21 12a9 9 0 1 1-3-6.7M21 3v6h-6" stroke="rgba(59,15,37,0.9)" />,
              },
            ].map((f, i) => (
              <Reveal key={f.title} delayMs={i * 70}>
                <article className="group rounded-3xl bg-white/45 backdrop-blur border border-white/65 shadow-softCard hover:shadow-softCardHover hover:-translate-y-0.5 transition-all p-6">
                  <div className="flex items-start gap-3">
                    <Icon className="shrink-0">
                      {f.icon}
                    </Icon>
                    <div>
                      <h3 className="text-base font-semibold text-zinc-900">{f.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-900/75">{f.body}</p>
                    </div>
                  </div>
                  <div className="mt-5 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-lilac/70 shadow-[0_0_18px_rgba(176,140,210,0.45)]" />
                    <span className="text-xs font-semibold text-zinc-900/65">Warm, practical, private</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* WHY DIFFERENT */}
        <section id="why-rewired" className="mx-auto w-full max-w-6xl px-4 sm:px-6 mt-12">
          <div className="grid lg:grid-cols-3 gap-4">
            <Reveal className="lg:col-span-1">
              <div className="rounded-3xl bg-white/45 backdrop-blur border border-white/65 shadow-softCard p-6 h-full">
                <h2 className="font-serif text-zinc-900 text-3xl tracking-tight">Why it feels different</h2>
                <p className="mt-3 text-zinc-900/75 text-base leading-relaxed">
                  Rewired is built for emotional safety first—then hope and activation.
                </p>
                <div className="mt-5 space-y-3">
                  {["No judgment", "No religious framing", "No shame-based messaging", "Not one-size-fits-all"].map((t) => (
                    <div key={t} className="flex items-center gap-2 text-sm text-zinc-900/75">
                      <span aria-hidden="true" className="h-2 w-2 rounded-full bg-amber/75 shadow-[0_0_18px_rgba(219,165,93,0.45)]" />
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={120} className="lg:col-span-2">
              <div className="rounded-3xl bg-gradient-to-br from-white/40 via-roseGold/12 to-lavender/18 backdrop-blur border border-white/65 shadow-softCard p-6 relative overflow-hidden">
                <span aria-hidden="true" className="absolute -top-20 -left-16 h-72 w-72 rounded-full bg-lavender/18 blur-3xl animate-glowPulse" />
                <span aria-hidden="true" className="absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-amber/18 blur-3xl animate-glowPulse [animation-delay:1100ms]" />

                <h3 className="relative text-base font-semibold text-zinc-900">Rooted in self-understanding</h3>
                <p className="relative mt-2 text-sm sm:text-base leading-relaxed text-zinc-900/78 max-w-2xl">
                  Instead of asking you to “just stop,” Rewired helps you understand what your mind and body are doing.
                  With compassionate education and practical resets, you can gradually create more choice and less autopilot.
                </p>

                <div className="relative mt-6 grid sm:grid-cols-2 gap-3">
                  {[
                    { a: "Language that helps", b: "Clear concepts you can use immediately." },
                    { a: "Regulation-forward", b: "Nervous-system support, gently integrated." },
                    { a: "Private by design", b: "A safe container for self-trust." },
                    { a: "Your patterns, your pace", b: "Consistency without pressure." },
                  ].map((row) => (
                    <div
                      key={row.a}
                      className="rounded-3xl bg-white/45 ring-1 ring-white/65 backdrop-blur p-4 hover:bg-white/55 transition-colors"
                    >
                      <h4 className="text-sm font-semibold text-zinc-900">{row.a}</h4>
                      <p className="mt-1 text-sm text-zinc-900/70">{row.b}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="stories" className="mx-auto w-full max-w-6xl px-4 sm:px-6 mt-12">
          <Reveal>
            <div>
              <h2 className="font-serif text-zinc-900 text-3xl tracking-tight">Stories</h2>
              <p className="mt-2 text-zinc-900/75 text-base max-w-3xl">
                Placeholder quotes—meant to reflect the emotional tone: understood, safe, and hopeful.
              </p>
            </div>
          </Reveal>

          <div className="mt-7 grid md:grid-cols-2 xl:grid-cols-4 gap-4">
            {[
              {
                quote: "I finally felt understood—without being judged for what I was dealing with.",
                name: "A supportive reader",
              },
              {
                quote: "This was the first space that didn&apos;t make me feel broken. It made me feel human.",
                name: "A quiet learner",
              },
              {
                quote: "I learned what was driving the pattern, and it gave me language for my experience.",
                name: "A returning to myself",
              },
              {
                quote: "It offered clarity and hope. I practiced resets, and I started to notice change.",
                name: "A gentle momentum",
              },
            ].map((t, i) => (
              <Reveal key={t.quote} delayMs={i * 70}>
                <article className="group relative rounded-3xl bg-white/45 backdrop-blur border border-white/65 shadow-softCard p-6 overflow-hidden hover:-translate-y-0.5 hover:shadow-softCardHover transition-all">
                  <span
                    aria-hidden="true"
                    className="absolute -top-10 -right-8 h-40 w-40 rounded-full bg-lilac/15 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                  <p className="relative text-sm leading-relaxed text-zinc-900/80">
                    “{t.quote}”
                  </p>
                  <div className="relative mt-5 flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-zinc-900/70">{t.name}</span>
                    <span className="inline-flex h-2.5 w-2.5 rounded-full bg-amber/80 shadow-[0_0_22px_rgba(219,165,93,0.55)]" />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto w-full max-w-6xl px-4 sm:px-6 mt-12">
          <Reveal>
            <div className="flex items-end justify-between gap-4 flex-wrap">
              <div>
                <h2 className="font-serif text-zinc-900 text-3xl tracking-tight">FAQ</h2>
                <p className="mt-2 text-zinc-900/75 text-base max-w-2xl">
                  Answers that stay respectful, private, and shame-free.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="mt-7 grid lg:grid-cols-2 gap-4">
            {[
              {
                q: "Is Rewired religious?",
                a: "No. Rewired is secular and non-judgmental. The focus is on understanding behavior patterns and supporting regulation—without religious framing.",
              },
              {
                q: "Do you use shame-based language?",
                a: "No. The tone is compassionate and validating. You&apos;ll explore patterns as learned responses, not moral failures.",
              },
              {
                q: "What if I slip or feel stuck?",
                a: "Slips and setbacks don&apos;t mean you&apos;ve failed. Rewired is designed to help you learn from what happened, regulate, and practice again with more clarity.",
              },
              {
                q: "Is this private and self-paced?",
                a: "That&apos;s the intention. Rewired is built to feel safe, discreet, and flexible, so you can move forward in your own time.",
              },
              {
                q: "Is this only for people who want to change immediately?",
                a: "No. It&apos;s for anyone who wants understanding, self-trust, and a gentler path toward new pathways—whether you&apos;re ready now or exploring slowly.",
              },
              {
                q: "Do you promise a one-size-fits-all recovery path?",
                a: "No. People&apos;s needs and rhythms differ. Rewired offers practical, self-paced support designed to meet you where you are.",
              },
            ].map((item, i) => (
              <Reveal key={item.q} delayMs={i * 60}>
                <details className="group rounded-3xl bg-white/45 backdrop-blur border border-white/65 shadow-softCard p-6">
                  <summary className="list-none cursor-pointer">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-base font-semibold text-zinc-900 pr-4">{item.q}</h3>
                      <span className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/55 ring-1 ring-white/65 group-open:bg-white/70 transition-colors">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path
                            d="M12 5v14M5 12h14"
                            stroke="rgba(59,15,37,0.85)"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            style={{ opacity: 0.9 }}
                            className="group-open:hidden"
                          />
                          <path
                            d="M5 12h14"
                            stroke="rgba(59,15,37,0.85)"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            className="hidden group-open:block"
                          />
                        </svg>
                      </span>
                    </div>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-900/75">{item.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section id="cta" className="mx-auto w-full max-w-6xl px-4 sm:px-6 mt-12">
          <Reveal>
            <div className="rounded-[28px] bg-gradient-to-br from-white/35 via-roseGold/12 to-lavender/18 backdrop-blur border border-white/65 shadow-[0_28px_120px_rgba(84,39,66,0.14)] overflow-hidden relative">
              <span
                aria-hidden="true"
                className="absolute -top-24 -left-16 h-96 w-96 rounded-full bg-amber/18 blur-3xl animate-glowPulse"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-28 right-0 h-96 w-96 rounded-full bg-lilac/15 blur-3xl animate-glowPulse [animation-delay:1100ms]"
              />

              <div className="relative p-6 sm:p-8 lg:p-10 grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/55 ring-1 ring-white/70 px-3 py-1.5 shadow-tiny">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber/85 shadow-[0_0_24px_rgba(219,165,93,0.65)]" />
                    <span className="text-xs font-semibold text-zinc-900/80">Warm, private momentum</span>
                  </div>
                  <h2 className="mt-5 font-serif text-zinc-900 text-3xl sm:text-4xl tracking-tight leading-[1.08]">
                    You are not broken. You can build something new.
                  </h2>
                  <p className="mt-4 text-zinc-900/78 text-base leading-relaxed max-w-xl">
                    Rewired offers a private, compassionate place to understand your patterns and move forward with clarity.
                    Start free, practice gently, and let understanding become new pathways.
                  </p>
                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <GlowButton variant="primary" onClick={() => scrollToId("cta-form")} ariaLabel="Begin Your Reset">
                      Begin Your Reset
                    </GlowButton>
                    <GlowButton variant="secondary" href="#faq" ariaLabel="Read FAQ">
                      Read the FAQ
                    </GlowButton>
                  </div>
                </div>

                <div className="relative">
                  <div className="rounded-3xl bg-white/45 ring-1 ring-white/65 backdrop-blur p-6 shadow-softCard">
                    <h3 className="text-base font-semibold text-zinc-900">A quick promise</h3>
                    <ul className="mt-4 space-y-3 text-sm text-zinc-900/75">
                      {[
                        "No shame. No moralizing.",
                        "Just clarity, nervous-system support, and practical reflection.",
                        "Your pace is welcome here.",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span aria-hidden="true" className="mt-1.5 h-2 w-2 rounded-full bg-roseGold/80 shadow-[0_0_18px_rgba(207,150,128,0.45)]" />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div id="cta-form" className="mt-6">
                      <form
                        className="space-y-3"
                        onSubmit={(e) => {
                          e.preventDefault();
                          const trimmed = email.trim();
                          if (!trimmed) return;
                          setSignupDone(true);
                        }}
                      >
                        <div>
                          <label
                            htmlFor="rewired-email"
                            className="text-sm font-semibold text-zinc-900"
                          >
                            Email address
                          </label>
                          <p className="mt-1 text-xs text-zinc-900/60 leading-relaxed">
                            Private demo UI. Connect this to your signup provider when you&apos;re ready.
                          </p>
                        </div>

                        <input
                          id="rewired-email"
                          name="email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            setSignupDone(false);
                          }}
                          placeholder="you@example.com"
                          autoComplete="email"
                          className="w-full rounded-2xl bg-white/55 ring-1 ring-white/70 backdrop-blur px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-900/45 shadow-[0_12px_40px_rgba(84,39,66,0.06)] focus:outline-none focus:ring-2 focus:ring-lilac/40"
                          aria-describedby="cta-form-help"
                        />

                        <GlowButton
                          variant="primary"
                          buttonType="submit"
                          ariaLabel="Begin Your Reset"
                          className="w-full"
                        >
                          Begin Your Reset
                        </GlowButton>

                        <p id="cta-form-help" className="text-xs text-zinc-900/60 leading-relaxed">
                          By continuing, you&apos;re choosing a shame-free space for understanding and practice.
                        </p>
                      </form>

                      {signupDone && (
                        <div
                          role="status"
                          aria-live="polite"
                          className="mt-4 rounded-2xl bg-white/65 ring-1 ring-white/70 backdrop-blur px-4 py-3 text-sm text-zinc-900/80 shadow-tiny"
                        >
                          Thanks. We received your email (placeholder). You can wire this up to your backend later.
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* FOOTER */}
        <footer className="mx-auto w-full max-w-6xl px-4 sm:px-6 pb-12 pt-10">
          <Reveal>
            <div className="rounded-3xl bg-white/35 backdrop-blur border border-white/65 shadow-softCard p-6 sm:p-8">
              <div className="flex flex-col md:flex-row md:items-start gap-8 justify-between">
                <div className="max-w-sm">
                  <div className="flex items-center gap-2">
                    <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-white/55 ring-1 ring-white/65 shadow-tiny overflow-hidden">
                      <span
                        aria-hidden="true"
                        className="absolute -inset-2 bg-[radial-gradient(circle_at_30%_30%,rgba(236,200,141,0.9),transparent_60%),radial-gradient(circle_at_70%_70%,rgba(176,140,210,0.55),transparent_60%)] blur-[8px] animate-glowPulse"
                      />
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="relative z-10 h-5 w-5">
                        <path
                          d="M3 12c4-6 7-6 10-3s6 3 8 0"
                          fill="none"
                          stroke="rgba(59,15,37,0.9)"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                        <path
                          d="M3 16c4-5 7-5 10-2s6 2 8-1"
                          fill="none"
                          stroke="rgba(193,154,184,0.9)"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          opacity="0.85"
                        />
                      </svg>
                    </div>
                    <span className="text-sm sm:text-base font-semibold tracking-wide text-zinc-900">Rewired</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-900/75">
                    Support for change without shame.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-semibold text-zinc-900">Explore</h4>
                    <div className="mt-3 flex flex-col gap-2">
                      {navLinks.map((l) => (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() => scrollToId(l.id)}
                          className="text-sm text-zinc-900/70 hover:text-zinc-900 transition-colors text-left"
                        >
                          {l.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-zinc-900">Privacy & Contact</h4>
                    <div className="mt-3 flex flex-col gap-2">
                      <a
                        href="#"
                        className="text-sm text-zinc-900/70 hover:text-zinc-900 transition-colors"
                      >
                        Privacy
                      </a>
                      <a
                        href="#"
                        className="text-sm text-zinc-900/70 hover:text-zinc-900 transition-colors"
                      >
                        Contact
                      </a>
                      <div className="mt-2 flex gap-2">
                        {["IG", "X", "Email"].map((s) => (
                          <a
                            key={s}
                            href="#"
                            aria-label={`Social placeholder: ${s}`}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/55 ring-1 ring-white/65 hover:bg-white/70 transition-colors"
                          >
                            <span className="text-xs font-semibold text-zinc-900/70">{s}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                <p className="text-xs text-zinc-900/60">
                  © {new Date().getFullYear()} Rewired. All rights reserved. (Placeholder)
                </p>
                <p className="text-xs text-zinc-900/60">
                  Built with a calm, shame-free tone.
                </p>
              </div>
            </div>
          </Reveal>
        </footer>
      </main>
    </div>
  );
}

