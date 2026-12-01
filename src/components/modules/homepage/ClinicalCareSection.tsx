import {
  ArrowUpRight,
  Clock,
  FileCheck2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ClinicalCareSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-wider text-primary uppercase">
            Modern Clinical Infrastructure
          </p>
          <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Hospital-Grade Care, Built for Digital Speed
          </h2>
        </div>
        <Button
          variant="outline"
          size="sm"
          render={<Link href="/about-us" />}
          nativeButton={false}
        >
          Explore our standards
          <ArrowUpRight className="size-4" />
        </Button>
      </div>

      <div className="grid gap-5 md:grid-cols-12">
        <div className="group relative overflow-hidden rounded-3xl border border-border/70 bg-card md:col-span-7">
          <Image
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80"
            alt="Modern hospital corridor and clinical facility"
            width={1200}
            height={800}
            className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur-md">
              <ShieldCheck className="size-3.5" />
              Verified Specialist Network
            </span>
            <h3 className="mt-3 font-heading text-xl font-bold sm:text-2xl">
              Strict BMDC Credential &amp; License Review
            </h3>
            <p className="mt-1.5 max-w-lg text-sm text-white/85">
              Every physician profile is manually vetted with medical license
              numbers, academic degrees, and clinical experience before going
              live.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:col-span-5">
          <div className="group relative overflow-hidden rounded-3xl border border-border/70 bg-card">
            <div className="grid h-full sm:grid-cols-5">
              <div className="relative h-44 sm:col-span-2 sm:h-full">
                <Image
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80"
                  alt="Doctor reviewing medical charts"
                  width={800}
                  height={800}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-5 sm:col-span-3">
                <div className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Sparkles className="size-4" />
                </div>
                <h3 className="mt-3 font-heading text-base font-bold text-foreground">
                  AI Symptom Assistant
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Describe your symptoms in plain language and get matched with
                  the right specialist in seconds.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-3xl border border-border/70 bg-muted/40 p-5">
              <Clock className="size-5 text-primary" />
              <p className="mt-3 font-heading text-2xl font-bold text-foreground">
                &lt; 2 min
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Average time to book &amp; confirm an appointment
              </p>
            </div>
            <div className="rounded-3xl border border-primary/20 bg-primary/5 p-5">
              <FileCheck2 className="size-5 text-primary" />
              <p className="mt-3 font-heading text-2xl font-bold text-foreground">
                Digital Rx
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Accessible prescriptions &amp; history in your portal
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
