"use client";

import {
  ArrowRight,
  CalendarCheck,
  Search,
  ShieldCheck,
  Star,
  Video,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const QUICK_SPECIALTIES = [
  "Cardiology",
  "Neurology",
  "Dermatology",
  "Pediatrics",
  "Medicine",
];

const HERO_AVATARS = [
  {
    src: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=200&q=80",
    alt: "Verified female specialist",
  },
  {
    src: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=200&q=80",
    alt: "Verified senior physician",
  },
  {
    src: "https://images.unsplash.com/photo-1666886573553-453e9cdbd967?auto=format&fit=crop&w=200&q=80",
    alt: "Verified clinical specialist",
  },
];

export default function Hero() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    if (trimmed) {
      router.push(`/doctors?searchTerm=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/doctors");
    }
  };

  return (
    <section className="relative isolate overflow-hidden border-b border-border/50 bg-gradient-to-br from-primary/[0.09] via-background to-cyan-500/[0.04]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[440px] w-[440px] rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-primary/20 bg-card/90 px-4 py-2 text-xs font-semibold text-primary shadow-sm shadow-primary/5 backdrop-blur">
              <span className="flex size-6 items-center justify-center rounded-full bg-primary/10">
                <ShieldCheck className="size-3.5" />
              </span>
              <span>BMDC-verified care, made simple</span>
            </div>

            <div className="space-y-5">
              <h1 className="max-w-2xl font-heading text-4xl font-bold tracking-[-0.04em] text-foreground sm:text-5xl lg:text-[4.1rem] lg:leading-[1.04]">
                Modern Healthcare,{" "}
                <span className="text-primary">Designed Around You.</span>
              </h1>
              <p className="max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                Discover board-certified specialists, reserve real-time slots
                with instant bKash checkout, and join HD video consultations
                from the comfort of home.
              </p>
            </div>

            <form
              onSubmit={handleSearch}
              className="flex flex-col gap-2 rounded-2xl border border-border/80 bg-card p-2 shadow-lg shadow-primary/10 ring-1 ring-white/70 sm:flex-row sm:items-center"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search doctor name, specialty, or qualification..."
                  className="h-12 border-0 bg-transparent pl-10 shadow-none focus-visible:ring-0"
                  aria-label="Search doctors"
                />
              </div>
              <Button type="submit" size="lg" className="h-12 rounded-xl px-6">
                Find a Doctor
                <ArrowRight className="size-4" />
              </Button>
            </form>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-muted-foreground">
                Departments:
              </span>
              {QUICK_SPECIALTIES.map((specialty) => (
                <Link
                  key={specialty}
                  href={`/doctors?specialization=${encodeURIComponent(specialty)}`}
                  className="rounded-full border border-border/70 bg-card/80 px-3.5 py-1.5 text-xs font-medium text-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                >
                  {specialty}
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6 border-t border-border/60 pt-6">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2.5">
                  {HERO_AVATARS.map((avatar) => (
                    <Image
                      key={avatar.src}
                      src={avatar.src}
                      alt={avatar.alt}
                      width={38}
                      height={38}
                      className="size-10 rounded-full object-cover ring-2 ring-background"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="size-3.5 fill-current" />
                    <span className="text-xs font-bold text-foreground">
                      4.9/5
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    Trusted by patients nationwide
                  </p>
                </div>
              </div>

              <div className="h-8 w-px bg-border/70 hidden sm:block" />

              <div>
                <p className="font-heading text-lg font-bold leading-none text-foreground">
                  100% Verified
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Licensed specialists &amp; instant slots
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto grid max-w-xl grid-cols-12 gap-4 rounded-[2rem] border border-white/80 bg-card/45 p-3 shadow-2xl shadow-primary/10 backdrop-blur-sm sm:gap-5 sm:p-4">
              <div className="relative col-span-8 overflow-hidden rounded-[1.6rem] border border-border/60 bg-muted shadow-xl shadow-primary/10">
                <Image
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=80"
                  alt="Senior medical specialist at PH Healthcare"
                  width={900}
                  height={1100}
                  priority
                  className="h-[380px] w-full object-cover object-top sm:h-[440px]"
                />
                <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/30 bg-background/90 p-3.5 shadow-lg backdrop-blur-md">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                        <Video className="size-4" />
                      </span>
                      <div>
                        <p className="font-heading text-xs font-bold text-foreground">
                          Instant Video Consultation
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          Direct dashboard join link
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Live
                    </span>
                  </div>
                </div>
              </div>

              <div className="col-span-4 flex flex-col gap-4">
                <div className="relative flex-1 overflow-hidden rounded-[1.6rem] border border-border/60 bg-muted shadow-lg">
                  <Image
                    src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=80"
                    alt="Specialist doctor smiling"
                    width={700}
                    height={800}
                    className="h-full min-h-[190px] w-full object-cover object-top"
                  />
                </div>

                <div className="rounded-[1.6rem] border border-primary/20 bg-card p-4 shadow-md shadow-primary/5">
                  <div className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <CalendarCheck className="size-5" />
                  </div>
                  <p className="mt-3 font-heading text-sm font-bold text-foreground">
                    Same-Day Slots
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                    Book &amp; confirm your serial number in under 60 seconds.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
