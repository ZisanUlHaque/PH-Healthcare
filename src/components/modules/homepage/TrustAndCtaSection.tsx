import { ArrowRight, FileCheck2, ShieldCheck, Stethoscope } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function TrustAndCtaSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col justify-between rounded-3xl bg-primary p-8 text-primary-foreground sm:p-10">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
              <ShieldCheck className="size-4" />
              For Patients
            </div>
            <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              Ready to book your next consultation?
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
              Browse available schedules, compare consultation fees
              transparently, and talk to a verified specialist from home.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              variant="secondary"
              size="lg"
              render={<Link href="/doctors" />}
              nativeButton={false}
            >
              Browse Doctors
              <ArrowRight className="size-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white/30 bg-transparent text-primary-foreground hover:bg-white/10 hover:text-primary-foreground"
              render={<Link href="/register">Create Patient Account</Link>}
              nativeButton={false}
            >
              Create Account
            </Button>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-border/80 bg-card p-8 sm:p-10">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <Stethoscope className="size-4" />
              For Medical Specialists
            </div>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Join our verified doctor network
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              Manage your own availability, publish consultation slots, and
              deliver care through a streamlined digital clinic dashboard.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <Button
              size="lg"
              render={<Link href="/apply" />}
              nativeButton={false}
            >
              Apply as a Doctor
              <ArrowRight className="size-4" />
            </Button>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <FileCheck2 className="size-4 text-primary" />
              BMDC License Verification Required
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
