import { Suspense } from "react";
import PublicDoctorList from "@/components/modules/doctors/doctor-list";
import { Skeleton } from "@/components/ui/skeleton";

export default function DoctorsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 space-y-2 border-b border-border/60 pb-6">
        <p className="text-xs font-semibold tracking-wider text-primary uppercase">
          Verified Specialists
        </p>
        <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">
          Find Your Doctor
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Browse verified medical professionals, filter by specialty, and book
          an instant online consultation.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <Skeleton key={item} className="h-64 rounded-2xl" />
            ))}
          </div>
        }
      >
        <PublicDoctorList />
      </Suspense>
    </section>
  );
}
