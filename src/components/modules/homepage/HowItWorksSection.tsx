import { CalendarSearch, CreditCard, Video } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Find & Choose a Slot",
    description:
      "Filter verified doctors by specialty, experience, or consultation fee—or ask our AI assistant to recommend the right specialist.",
    icon: CalendarSearch,
  },
  {
    step: "02",
    title: "Confirm with Instant Payment",
    description:
      "Select your preferred time slot and complete checkout securely via bKash to lock in your serial number.",
    icon: CreditCard,
  },
  {
    step: "03",
    title: "Join Consultation & Get Care",
    description:
      "Access your video meeting link directly from your Patient Dashboard at your scheduled time and receive follow-up prescriptions.",
    icon: Video,
  },
];

export default function HowItWorksSection() {
  return (
    <section className="relative overflow-hidden border-y border-border/50 bg-gradient-to-b from-primary/[0.035] via-muted/20 to-background">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center space-y-2">
          <p className="text-xs font-semibold tracking-wider text-primary uppercase">
            Simple Patient Journey
          </p>
          <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            How PH Healthcare Works
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            From symptom discovery to video consultation in three
            straightforward steps.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="group relative overflow-hidden rounded-3xl border border-border/70 bg-card/90 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-xl hover:shadow-primary/5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-6" />
                  </div>
                  <span className="font-heading text-3xl font-bold text-muted-foreground/25">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
