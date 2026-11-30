import {
  ArrowRight,
  Baby,
  Brain,
  HeartPulse,
  Microscope,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

const SPECIALTIES = [
  {
    name: "Cardiology",
    description:
      "Heart health, hypertension, ECG reviews, and preventive cardiac care.",
    icon: HeartPulse,
  },
  {
    name: "Neurology",
    description:
      "Migraines, sleep disorders, nerve conditions, and neurological consults.",
    icon: Brain,
  },
  {
    name: "Dermatology",
    description:
      "Skin allergies, acne treatment, rashes, and hair & scalp care.",
    icon: Sparkles,
  },
  {
    name: "Pediatrics",
    description:
      "Child wellness, growth milestones, fever care, and immunization advice.",
    icon: Baby,
  },
  {
    name: "Medicine",
    description:
      "Primary care, chronic illness management, and diagnostic evaluations.",
    icon: Stethoscope,
  },
  {
    name: "Pathology & Diagnostics",
    description:
      "Lab report interpretation, blood panels, and follow-up test guidance.",
    icon: Microscope,
  },
];

export default function SpecialtiesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-wider text-primary uppercase">
            Medical Departments
          </p>
          <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Browse by Specialty
          </h2>
          <p className="max-w-xl text-sm text-muted-foreground sm:text-base">
            Select a clinical department to explore verified doctors and book
            available slots.
          </p>
        </div>
        <Link
          href="/doctors"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          View all specialists
          <ArrowRight className="size-4" />
        </Link>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SPECIALTIES.map((specialty) => {
          const Icon = specialty.icon;
          return (
            <Link
              key={specialty.name}
              href={`/doctors?specialization=${encodeURIComponent(specialty.name)}`}
              className="group block"
            >
              <Card className="h-full transition-all duration-200 hover:-translate-y-0.5 hover:ring-primary/40 hover:shadow-md">
                <CardContent className="flex items-start gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-heading text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                      {specialty.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {specialty.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
