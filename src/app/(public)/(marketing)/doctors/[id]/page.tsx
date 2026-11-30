import {
  ArrowLeft,
  BadgeCheck,
  BriefcaseBusiness,
  GraduationCap,
  ScrollText,
  ShieldCheck,
  Stethoscope,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { getAllPublicDoctors, getPublicDoctorProfile } from "@/api";
import DoctorBooking from "@/components/modules/doctors/dootor-booking";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export async function generateStaticParams() {
  const limit = 100;
  const first = await getAllPublicDoctors({ page: 1, limit });

  const totalPages = first.meta.totalPages ?? 1;

  const all = [...first.data];

  for (let page = 2; page <= totalPages; page++) {
    const data = await getAllPublicDoctors({ page, limit });
    all.push(...data.data);
  }

  return all.map((doctor) => ({ id: doctor.id }));
}

function getInitials(name: string) {
  return name
    .replace(/^Dr\.?\s*/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default async function DoctorProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const data = await getPublicDoctorProfile(id);

  const doctor = data.data || undefined;

  if (!doctor) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center space-y-4">
        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
          <Stethoscope className="size-7" />
        </div>
        <h1 className="font-heading text-xl font-semibold">Doctor not found</h1>
        <p className="text-sm text-muted-foreground">
          The specialist profile you are looking for may have been removed or is
          unavailable.
        </p>
        <Button
          variant="outline"
          render={<Link href="/doctors">Back to doctors</Link>}
          nativeButton={false}
        >
          Back to doctors
        </Button>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Button
          variant="ghost"
          size="sm"
          render={<Link href="/doctors" />}
          nativeButton={false}
        >
          <ArrowLeft className="size-4" />
          Back to doctors
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <Card>
            <CardHeader className="border-b border-border/60 pb-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-primary/10 font-heading text-xl font-bold text-primary">
                  {getInitials(doctor.name)}
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <CardTitle className="text-2xl font-bold">
                      {doctor.name}
                    </CardTitle>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      <BadgeCheck className="size-3.5" />
                      Verified
                    </span>
                  </div>
                  <CardDescription className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                    <Stethoscope className="size-4" />
                    {doctor.specialization}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-6 pt-2">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-xl bg-muted/40 p-3.5">
                  <GraduationCap className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      Qualifications
                    </p>
                    <p className="text-sm font-medium text-foreground">
                      {doctor.qualifications}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl bg-muted/40 p-3.5">
                  <BriefcaseBusiness className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      Experience
                    </p>
                    <p className="text-sm font-medium text-foreground">
                      {doctor.experienceYears}{" "}
                      {doctor.experienceYears === 1 ? "year" : "years"} of
                      clinical practice
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl bg-muted/40 p-3.5">
                  <ScrollText className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      Medical License No.
                    </p>
                    <p className="font-mono text-sm font-medium text-foreground">
                      {doctor.licenseNumber}
                    </p>
                  </div>
                </div>

                {doctor.consultationFee != null && (
                  <div className="flex items-start gap-3 rounded-xl bg-primary/5 p-3.5 ring-1 ring-primary/15">
                    <Wallet className="mt-0.5 size-5 shrink-0 text-primary" />
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">
                        Consultation Fee
                      </p>
                      <p className="font-heading text-base font-bold text-foreground">
                        ৳{doctor.consultationFee}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {doctor.bio && (
                <div className="space-y-2 border-t border-border/60 pt-5">
                  <h2 className="font-heading text-base font-semibold text-foreground">
                    About the Doctor
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {doctor.bio}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-5">
          <div className="sticky top-24 space-y-4">
            <Card className="ring-primary/20">
              <CardHeader className="border-b border-border/60 pb-4">
                <CardTitle className="text-lg">Book Appointment</CardTitle>
                <CardDescription>
                  Select an available slot today. Checkout redirects securely to
                  bKash payment.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-2">
                <DoctorBooking doctorId={doctor.id} />
                <div className="mt-5 flex items-center gap-2 rounded-xl bg-muted/50 px-3 py-2.5 text-xs text-muted-foreground">
                  <ShieldCheck className="size-4 shrink-0 text-primary" />
                  <span>
                    Your serial number and video link will appear in your
                    dashboard right after payment.
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
