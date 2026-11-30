"use client";

import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  GraduationCap,
  Search,
  SlidersHorizontal,
  Stethoscope,
  X,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useSuspenseGetPublicDoctors } from "@/hooks";
import useDebounce from "@/hooks/debounce.hook";
import { cn } from "@/lib/utils";
import type { PublicDoctorParams } from "@/types";

const SPECIALTY_FILTERS = [
  "All",
  "Cardiology",
  "Neurology",
  "Dermatology",
  "Pediatrics",
  "Medicine",
  "Gynecology",
  "Orthopedics",
];

function getInitials(name: string) {
  return name
    .replace(/^Dr\.?\s*/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function PublicDoctorList() {
  const urlParams = useSearchParams();
  const initialSearch = urlParams.get("searchTerm") ?? "";
  const initialSpecialty = urlParams.get("specialization") ?? "";

  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState(initialSearch);
  const [specialization, setSpecialization] = useState(initialSpecialty);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const debouncedSearch = useDebounce(searchInput, 350);

  useEffect(() => {
    setSearchInput(urlParams.get("searchTerm") ?? "");
    setSpecialization(urlParams.get("specialization") ?? "");
    setPage(1);
  }, [urlParams]);

  const queryParams: PublicDoctorParams = {
    page,
    limit: 12,
    ...(debouncedSearch.trim() ? { searchTerm: debouncedSearch.trim() } : {}),
    ...(specialization && specialization !== "All" ? { specialization } : {}),
    sortBy: "experienceYears",
    sortOrder,
  };

  const hasActiveFilters =
    Boolean(searchInput.trim()) || Boolean(specialization);

  const handleReset = () => {
    setSearchInput("");
    setSpecialization("");
    setPage(1);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-border/70 bg-card p-4 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
                setPage(1);
              }}
              placeholder="Search by doctor name, specialty, or degree..."
              className="h-10 pl-10"
              aria-label="Search doctors"
            />
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                setSortOrder((prev) => (prev === "desc" ? "asc" : "desc"))
              }
              className="h-10 gap-1.5"
            >
              <SlidersHorizontal className="size-4 text-primary" />
              Experience:{" "}
              {sortOrder === "desc" ? "Most Experienced" : "Ascending"}
            </Button>

            {hasActiveFilters && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleReset}
                className="h-10 text-muted-foreground hover:text-destructive"
              >
                <X className="size-4" />
                Reset
              </Button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {SPECIALTY_FILTERS.map((item) => {
            const isSelected =
              item === "All" ? !specialization : specialization === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setSpecialization(item === "All" ? "" : item);
                  setPage(1);
                }}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border/80 bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <Suspense fallback={<PublicDoctorListLoading />}>
        <PublicDoctorGrid
          {...queryParams}
          onPageChange={setPage}
          onReset={handleReset}
          hasActiveFilters={hasActiveFilters}
        />
      </Suspense>
    </div>
  );
}

function PublicDoctorGrid({
  onPageChange,
  onReset,
  hasActiveFilters,
  ...params
}: PublicDoctorParams & {
  onPageChange: (page: number) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
}) {
  const { data } = useSuspenseGetPublicDoctors(params);

  const doctors = data?.data ?? [];
  const meta = data?.meta;
  const totalPages = meta?.totalPages ?? 1;
  const currentPage = meta?.page ?? 1;

  if (doctors.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border py-16 text-center px-4">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Stethoscope className="size-7" />
        </div>
        <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
          No matching doctors found
        </h3>
        <p className="mt-1 max-w-md text-sm text-muted-foreground">
          {hasActiveFilters
            ? "Try adjusting your search term or clearing the active specialty filter."
            : "No verified doctors are currently listed. Please check back shortly."}
        </p>
        {hasActiveFilters && (
          <Button onClick={onReset} variant="outline" className="mt-5">
            Clear All Filters
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {doctors.map((doctor) => (
          <Card
            key={doctor.id}
            className="flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:ring-primary/40 hover:shadow-md"
          >
            <div>
              <CardHeader className="pb-4">
                <div className="flex items-start gap-3.5">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 font-heading text-base font-bold text-primary">
                    {getInitials(doctor.name)}
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-1.5">
                      <CardTitle className="truncate text-base font-semibold">
                        {doctor.name}
                      </CardTitle>
                      <BadgeCheck
                        className="size-4 shrink-0 text-primary"
                        aria-label="Verified Doctor"
                      />
                    </div>
                    <CardDescription className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                      <Stethoscope className="size-3" />
                      {doctor.specialization}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-2.5 text-sm text-muted-foreground">
                <p className="flex items-start gap-2">
                  <GraduationCap className="mt-0.5 size-4 shrink-0 text-foreground/70" />
                  <span className="line-clamp-2">{doctor.qualifications}</span>
                </p>
                <p className="flex items-center gap-2">
                  <BriefcaseBusiness className="size-4 shrink-0 text-foreground/70" />
                  <span>
                    {doctor.experienceYears}{" "}
                    {doctor.experienceYears === 1 ? "year" : "years"} of
                    experience
                  </span>
                </p>
              </CardContent>
            </div>

            <CardFooter className="mt-2 flex items-center justify-between border-t border-border/60 pt-4">
              <div>
                <p className="text-[11px] font-medium text-muted-foreground uppercase">
                  Consultation Fee
                </p>
                <p className="font-heading text-base font-bold text-foreground">
                  {doctor.consultationFee
                    ? `৳${doctor.consultationFee}`
                    : "Contact"}
                </p>
              </div>
              <Button
                size="sm"
                render={<Link href={`/doctors/${doctor.id}`} />}
                nativeButton={false}
              >
                Book Slot
                <ArrowRight className="size-3.5" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage <= 1}
            onClick={() => onPageChange(currentPage - 1)}
          >
            Previous
          </Button>
          <span className="px-3 text-xs font-medium text-muted-foreground">
            Page {currentPage} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(currentPage + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}

function PublicDoctorListLoading() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <div
          key={item}
          className="space-y-4 rounded-2xl border border-border/60 bg-card p-6"
        >
          <div className="flex items-center gap-3">
            <Skeleton className="size-12 rounded-2xl" />
            <div className="space-y-2 flex-1">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-3 w-1/3" />
            </div>
          </div>
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <div className="flex justify-between pt-2">
            <Skeleton className="h-8 w-20" />
            <Skeleton className="h-8 w-24 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
