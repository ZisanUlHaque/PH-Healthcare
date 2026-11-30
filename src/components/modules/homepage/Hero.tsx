"use client";

import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Video,
} from "lucide-react";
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
    <section className="relative overflow-hidden border-b border-border/50 bg-gradient-to-b from-primary/[0.06] via-background to-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-7 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1.5 text-xs font-medium text-primary">
              <ShieldCheck className="size-4" />
              <span>BMDC Verified Specialists • Instant Online Care</span>
            </div>

            <div className="space-y-4">
              <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.1]">
                Compassionate Care,{" "}
                <span className="text-primary">Booked in Seconds</span>
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Connect with verified specialist doctors, pick a convenient time
                slot, pay securely with bKash, and join your video consultation
                from anywhere.
              </p>
            </div>

            <form
              onSubmit={handleSearch}
              className="flex flex-col gap-2.5 rounded-2xl border border-border/80 bg-card p-2 shadow-sm sm:flex-row sm:items-center"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search doctor name, specialty, or qualification..."
                  className="h-11 border-0 bg-transparent pl-10 shadow-none focus-visible:ring-0"
                  aria-label="Search doctors"
                />
              </div>
              <Button type="submit" size="lg" className="h-11 px-6">
                Find a Doctor
                <ArrowRight className="size-4" />
              </Button>
            </form>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-muted-foreground">
                Popular:
              </span>
              {QUICK_SPECIALTIES.map((specialty) => (
                <Link
                  key={specialty}
                  href={`/doctors?specialization=${encodeURIComponent(specialty)}`}
                  className="rounded-full border border-border/70 bg-card px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                >
                  {specialty}
                </Link>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-border/60 pt-6 sm:max-w-lg">
              <div>
                <p className="font-heading text-2xl font-bold text-foreground">
                  100%
                </p>
                <p className="text-xs text-muted-foreground">
                  Verified Licenses
                </p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-foreground">
                  24/7
                </p>
                <p className="text-xs text-muted-foreground">
                  AI Symptom Triage
                </p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-foreground">
                  Instant
                </p>
                <p className="text-xs text-muted-foreground">
                  bKash Confirmation
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div className="rounded-3xl border border-border/80 bg-card p-6 shadow-xl shadow-primary/5">
                <div className="flex items-center justify-between border-b border-border/60 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Stethoscope className="size-6" />
                    </div>
                    <div>
                      <p className="font-heading text-sm font-semibold text-foreground">
                        Verified Teleconsultation
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Real-time serial &amp; video link
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                    <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Available
                  </span>
                </div>

                <div className="mt-5 space-y-3.5">
                  <div className="flex items-start gap-3 rounded-2xl bg-muted/50 p-3.5">
                    <CalendarCheck className="mt-0.5 size-5 shrink-0 text-primary" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Pick Your Preferred Slot
                      </p>
                      <p className="text-xs text-muted-foreground">
                        View live doctor schedules and reserve your serial
                        number instantly.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl bg-muted/50 p-3.5">
                    <Video className="mt-0.5 size-5 shrink-0 text-primary" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        1-Click Video Room
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Join directly from your Patient Dashboard with your
                        assigned joining time.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl bg-primary/5 p-3.5 ring-1 ring-primary/15">
                    <Sparkles className="mt-0.5 size-5 shrink-0 text-primary" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Unsure Which Specialist?
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Use the AI Health Assistant in the bottom corner to
                        match symptoms with doctors.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="size-4 text-primary" />
                    Encrypted Health Records
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="size-4 text-primary" />
                    Zero Waiting Room
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
