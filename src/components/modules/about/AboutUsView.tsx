"use client";

import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  Lock,
  ScanSearch,
  Star,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const P = {
  a: "https://images.unsplash.com/photo-1639154968821-6dbc3efb8d23?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  b: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=1600&q=80",
  c: "https://images.unsplash.com/photo-1666886573553-453e9cdbd967?auto=format&fit=crop&w=1600&q=80",
  d: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1600&q=80",
  e: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1600&q=80",
  f: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=80",
};

const SPECIALTIES = [
  "Cardiology",
  "Neurology",
  "Dermatology",
  "Pediatrics",
  "Orthopedics",
  "Gynecology",
  "Psychiatry",
  "Endocrinology",
  "ENT",
  "Nephrology",
];

const STATS = [
  { to: 50, suffix: "+", label: "Verified specialists nationwide" },
  { to: 97, suffix: "%", label: "Patient satisfaction on video visits" },
  { to: 24, suffix: "/7", label: "AI triage and live slot discovery" },
];

const STEPS = [
  {
    title: "Describe how you feel",
    body: "Write your symptoms in your own words. AI triage suggests the right specialty in seconds, so you never have to guess.",
    image: P.e,
  },
  {
    title: "Choose a verified doctor",
    body: "Each profile shows a checked BMDC license, the consultation fee and the next free slot before you commit.",
    image: P.b,
  },
  {
    title: "Join your video room",
    body: "Open one secure link at your booked time. No app to install and no waiting-room crowd.",
    image: P.c,
  },
  {
    title: "Keep your care on track",
    body: "Prescriptions and reports stay in your account, and a follow-up visit is one tap away.",
    image: P.a,
  },
];

const VALUES = [
  {
    title: "Compassion",
    text: "The highest standard of medical care, delivered with sensitivity.",
    image: P.a,
  },
  {
    title: "Transparency",
    text: "Fees, license numbers and serial timelines shown upfront.",
    image: P.d,
  },
  {
    title: "Flexibility",
    text: "Morning, afternoon or evening slots that fit your day.",
    image: P.f,
  },
  {
    title: "Collaboration",
    text: "Patients, physicians and specialists in one clinical workflow.",
    image: P.c,
  },
  {
    title: "Excellence",
    text: "Every specialist vetted for qualifications and outcomes.",
    image: P.b,
  },
];

const INSIGHTS = [
  {
    title: "Top benefits of regular preventive health checkups",
    date: "Nov 2026",
    image: P.d,
  },
  {
    title: "The link between stress, sleep and physical health",
    date: "Nov 2026",
    image: P.c,
  },
  {
    title: "Preparing for your first online video consultation",
    date: "Oct 2026",
    image: P.e,
  },
];

/* ---------- helpers ---------- */

function useInView<T extends HTMLElement>(once = true) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          if (once) io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once]);
  return [ref, seen] as const;
}

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "ph-r transition-all duration-700 ease-out",
        seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
        className,
      )}
    >
      {children}
    </div>
  );
}

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const [ref, seen] = useInView<HTMLSpanElement>();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) {
      setN(to);
      return;
    }
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - t0) / 1600, 1);
      setN(Math.round(to * (1 - (1 - p) ** 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {n}
      {suffix}
    </span>
  );
}

// Falls back to a soft gradient if a remote photo ever fails to load.
function Photo({
  src,
  alt = "",
  w = 1000,
  h = 1000,
  className,
  priority,
}: {
  src: string;
  alt?: string;
  w?: number;
  h?: number;
  className?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "bg-gradient-to-br from-primary/40 to-slate-900",
          className,
        )}
      />
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      width={w}
      height={h}
      priority={priority}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

/* ---------- page ---------- */

export default function AboutUsView() {
  const [step, setStep] = useState(0);
  const [val, setVal] = useState(0);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setStep(Number((e.target as HTMLElement).dataset.i));
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const el of stepRefs.current) {
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  return (
    <div className="pb-24 font-sans">
      <style>{`
        @keyframes ph-up{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}
        @keyframes ph-arch{from{clip-path:inset(100% 0 0 0 round 999px 999px 24px 24px)}to{clip-path:inset(0 0 0 0 round 999px 999px 24px 24px)}}
        @keyframes ph-ecg{0%{stroke-dashoffset:1600}60%,100%{stroke-dashoffset:0}}
        @keyframes ph-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        @keyframes ph-marquee{to{transform:translateX(-50%)}}
        .ph-in{opacity:0;animation:ph-up .9s cubic-bezier(.2,.7,.2,1) forwards}
        .ph-arch{animation:ph-arch 1.4s cubic-bezier(.7,0,.2,1) .2s both}
        .ph-ecg{stroke-dasharray:1600;animation:ph-ecg 5s ease-in-out infinite}
        .ph-float{animation:ph-float 6s ease-in-out infinite}
        .ph-marquee{animation:ph-marquee 38s linear infinite}
        @media (prefers-reduced-motion:reduce){
          .ph-in,.ph-arch,.ph-ecg,.ph-float,.ph-marquee{animation:none!important;opacity:1!important;stroke-dashoffset:0!important}
          .ph-r{transition:none!important;opacity:1!important;transform:none!important}
        }
      `}</style>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#071A1E] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -right-40 size-[560px] rounded-full bg-primary/30 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pt-14 pb-10 sm:px-6 lg:grid-cols-12 lg:px-8 lg:pt-20">
          <div className="space-y-8 lg:col-span-7">
            <p
              className="ph-in inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-white/80"
              style={{ animationDelay: "100ms" }}
            >
              <BadgeCheck className="size-4 text-primary-foreground" />
              Every doctor is license-verified
            </p>
            <h1
              className="font-heading ph-in text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "250ms" }}
            >
              Specialist care,{" "}
              <em className="font-normal text-white/60">wherever you are.</em>
            </h1>
            <p
              className="ph-in max-w-xl text-lg leading-relaxed text-white/70"
              style={{ animationDelay: "450ms" }}
            >
              PH Healthcare connects patients and doctors through smart
              scheduling, secure video rooms and clear follow-up, from the first
              symptom to full recovery.
            </p>
            <div
              className="ph-in flex flex-wrap gap-3"
              style={{ animationDelay: "650ms" }}
            >
              <Button
                size="lg"
                className="bg-white text-slate-950 hover:bg-white/90"
                render={<Link href="/doctors" />}
                nativeButton={false}
              >
                Find a doctor
                <ArrowRight className="size-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white"
                render={<a href="#how-it-works">See how it works</a>}
                nativeButton={false}
              />
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:col-span-5">
            <div className="ph-arch overflow-hidden rounded-t-[999px] rounded-b-3xl bg-slate-800">
              <Photo
                src={P.a}
                alt="Specialist doctor ready for a consultation"
                w={900}
                h={1100}
                priority
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
            <div
              className="ph-in ph-float absolute top-24 -left-4 flex items-center gap-3 rounded-2xl border border-white/20 bg-white/90 p-3 text-slate-900 shadow-2xl backdrop-blur-md sm:-left-12"
              style={{ animationDelay: "1.2s" }}
            >
              <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <CalendarClock className="size-5" />
              </span>
              <div>
                <p className="text-xs text-slate-500">Next free slot</p>
                <p className="text-sm font-semibold">Today, 6:30 PM</p>
              </div>
            </div>
            <div
              className="ph-in absolute -right-2 bottom-10 flex items-center gap-2 rounded-2xl border border-white/20 bg-slate-950/70 px-4 py-3 shadow-2xl backdrop-blur-md sm:-right-8"
              style={{ animationDelay: "1.5s" }}
            >
              <Star className="size-4 fill-amber-400 text-amber-400" />
              <p className="text-sm font-medium">97% patient satisfaction</p>
            </div>
          </div>
        </div>

        {/* ECG line draws itself under the hero */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 80"
          preserveAspectRatio="none"
          className="relative h-14 w-full text-primary-foreground/60"
        >
          <path
            className="ph-ecg"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M0 40H250l18-28 24 58 20-46 14 16H620l18-28 24 58 20-46 14 16H1200"
          />
        </svg>
      </section>

      {/* Specialty marquee */}
      <section
        className="overflow-hidden border-b border-border bg-background py-5"
        aria-label="Specialties available"
      >
        <div className="ph-marquee flex w-max gap-10 whitespace-nowrap">
          {["a", "b"].flatMap((pass) =>
            SPECIALTIES.map((s) => (
              <span
                key={`${s}-${pass}`}
                className="font-heading flex items-center gap-10 text-2xl text-muted-foreground"
              >
                {s}
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-primary"
                />
              </span>
            )),
          )}
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          {STATS.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 120}
              className="border-t-2 border-primary pt-5"
            >
              <p className="font-heading text-6xl text-foreground sm:text-7xl">
                <CountUp to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-muted-foreground">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Journey: sticky image follows scroll */}
      <section
        id="how-it-works"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8"
      >
        <Reveal className="mb-14 max-w-2xl">
          <h2 className="font-heading text-4xl tracking-tight text-foreground sm:text-5xl">
            From first symptom to follow-up, in four steps.
          </h2>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-3xl bg-slate-900">
              {STEPS.map((s, i) => (
                <Photo
                  key={s.title}
                  src={s.image}
                  alt={s.title}
                  w={900}
                  h={1100}
                  className={cn(
                    "absolute inset-0 size-full object-cover object-top transition-opacity duration-700",
                    i === step ? "opacity-100" : "opacity-0",
                  )}
                />
              ))}
            </div>
          </div>

          <ol className="relative lg:col-span-7">
            <span
              aria-hidden="true"
              className="absolute top-0 left-5 h-full w-px bg-border"
            />
            <span
              aria-hidden="true"
              className="absolute top-0 left-5 w-px bg-primary transition-[height] duration-700"
              style={{ height: `${((step + 1) / STEPS.length) * 100}%` }}
            />
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                data-i={i}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                className="relative flex min-h-[44vh] gap-6 py-8 pl-0"
              >
                <span
                  className={cn(
                    "relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border text-sm font-semibold transition-colors duration-500",
                    i <= step
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground",
                  )}
                >
                  {i + 1}
                </span>
                <div
                  className={cn(
                    "space-y-3 transition-opacity duration-500",
                    i === step ? "opacity-100" : "opacity-40",
                  )}
                >
                  <h3 className="font-heading text-3xl text-foreground">
                    {s.title}
                  </h3>
                  <p className="max-w-md leading-relaxed text-muted-foreground">
                    {s.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Values: expanding image panels */}
      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="font-heading max-w-xl text-4xl tracking-tight text-foreground sm:text-5xl">
            What you can expect at every visit.
          </h2>
          <p className="max-w-sm text-sm text-muted-foreground">
            Hover or tap a panel to read more.
          </p>
        </Reveal>

        <div className="flex flex-col gap-3 lg:h-[520px] lg:flex-row">
          {VALUES.map((v, i) => {
            const on = i === val;
            return (
              <button
                key={v.title}
                type="button"
                onMouseEnter={() => setVal(i)}
                onFocus={() => setVal(i)}
                onClick={() => setVal(i)}
                aria-expanded={on}
                className={cn(
                  "group relative min-h-[120px] cursor-pointer overflow-hidden rounded-3xl bg-slate-900 text-left text-white transition-[flex-grow] duration-700 ease-[cubic-bezier(.7,0,.2,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:basis-0",
                  on ? "lg:grow-[4]" : "lg:grow",
                )}
              >
                <Photo
                  src={v.image}
                  alt={v.title}
                  w={800}
                  h={1000}
                  className="absolute inset-0 size-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-heading text-2xl">{v.title}</h3>
                  <p
                    className={cn(
                      "mt-2 max-w-xs text-sm leading-relaxed text-white/80 transition-all duration-500",
                      on
                        ? "max-h-24 opacity-100"
                        : "max-h-0 opacity-0 lg:max-h-0",
                    )}
                  >
                    {v.text}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Trust */}
      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal className="rounded-3xl bg-primary p-10 text-primary-foreground">
            <ScanSearch className="size-8" />
            <h3 className="font-heading mt-6 text-3xl">
              Matched to the right specialist
            </h3>
            <p className="mt-3 max-w-md leading-relaxed text-primary-foreground/80">
              Digital scheduling and AI symptom matching point you to the right
              doctor first time, so your first appointment counts.
            </p>
          </Reveal>
          <Reveal
            delay={150}
            className="rounded-3xl bg-[#071A1E] p-10 text-white"
          >
            <Lock className="size-8" />
            <h3 className="font-heading mt-6 text-3xl">Private by design</h3>
            <p className="mt-3 max-w-md leading-relaxed text-white/70">
              Records and consultation links sit behind authenticated,
              role-based access. Only you and your doctor can open them.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Insights */}
      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 flex items-end justify-between gap-4">
          <h2 className="font-heading text-3xl tracking-tight text-foreground sm:text-4xl">
            Health guidance worth reading
          </h2>
          <Button
            variant="outline"
            size="sm"
            render={<Link href="/doctors" />}
            nativeButton={false}
          >
            Consult a specialist
            <ArrowRight className="size-4" />
          </Button>
        </Reveal>
        <div className="grid gap-8 md:grid-cols-3">
          {INSIGHTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 120}>
              <Link href="/doctors" className="group block space-y-4">
                <div className="overflow-hidden rounded-3xl">
                  <Photo
                    src={p.image}
                    alt={p.title}
                    w={800}
                    h={560}
                    className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="text-xs text-muted-foreground">{p.date}</p>
                <h3 className="font-heading text-xl leading-snug text-foreground group-hover:text-primary">
                  {p.title}
                </h3>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Closing */}
      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-[#071A1E] text-white">
          <Photo
            src={P.f}
            alt="Modern clinical environment"
            w={1600}
            h={700}
            className="absolute inset-0 size-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071A1E] via-[#071A1E]/80 to-primary/30" />
          <div className="relative flex flex-col items-start gap-8 p-10 sm:p-16">
            <h2 className="font-heading max-w-xl text-4xl tracking-tight sm:text-5xl">
              Book your first video consultation today.
            </h2>
            <Button
              size="lg"
              className="bg-white text-slate-950 hover:bg-white/90"
              render={<Link href="/doctors" />}
              nativeButton={false}
            >
              Book appointment
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
