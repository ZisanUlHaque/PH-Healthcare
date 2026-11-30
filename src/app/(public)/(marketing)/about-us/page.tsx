import {
  ArrowRight,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Video,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const PILLARS = [
  {
    title: "Verified Medical Network",
    description:
      "Every doctor on PH Healthcare undergoes manual credential and BMDC license verification by our clinical review team before appearing in the directory.",
    icon: ShieldCheck,
  },
  {
    title: "Frictionless Telehealth",
    description:
      "From transparent consultation fees and real-time slot availability to instant bKash confirmation and 1-click video calls, every step is built for clarity.",
    icon: Video,
  },
  {
    title: "Intelligent Specialist Discovery",
    description:
      "Our AI Health Assistant helps patients translate everyday symptoms into actionable specialist recommendations in seconds.",
    icon: Sparkles,
  },
  {
    title: "Patient-First Experience",
    description:
      "Organized serial numbers, clear joining times, and accessible digital records ensure neither patients nor doctors waste time.",
    icon: HeartHandshake,
  },
];

export default function AboutUsPage() {
  return (
    <div className="space-y-16 pb-16">
      <section className="border-b border-border/60 bg-gradient-to-b from-primary/[0.06] to-background">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold tracking-wider text-primary uppercase">
              About PH Healthcare
            </p>
            <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Making trusted specialist care accessible from anywhere.
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              PH Healthcare is a modern telehealth platform designed to bridge
              the gap between patients seeking timely medical advice and
              verified specialist doctors.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl space-y-2">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Our Clinical &amp; Design Pillars
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Every workflow is built around safety, transparency, and ease of
            use.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Card key={pillar.title}>
                <CardContent className="flex items-start gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="size-6" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-heading text-lg font-semibold text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-border/80 bg-muted/40 p-8 sm:flex-row sm:items-center sm:p-10">
          <div className="space-y-2">
            <h2 className="font-heading text-2xl font-bold text-foreground">
              Experience modern digital healthcare
            </h2>
            <p className="max-w-xl text-sm text-muted-foreground sm:text-base">
              Book a consultation with a verified specialist today or apply to
              practice on PH Healthcare.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              size="lg"
              render={<Link href="/doctors" />}
              nativeButton={false}
            >
              Find a Doctor
              <ArrowRight className="size-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              render={<Link href="/apply" />}
              nativeButton={false}
            >
              <Stethoscope className="size-4 text-primary" />
              Join as Doctor
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
