import { Quote, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const TESTIMONIALS = [
  {
    name: "Nadia Rahman",
    context: "Cardiology Consultation",
    quote:
      "Booking a slot took less than a minute. Paying with bKash gave me my serial number right away, and joining the video call from my dashboard was effortless.",
  },
  {
    name: "Tanvir Ahmed",
    context: "Neurology Follow-up",
    quote:
      "I wasn't sure which specialist to pick for recurring migraines. The AI assistant recommended a neurologist, and I had my consultation the same evening.",
  },
  {
    name: "Dr. Farhana Karim",
    context: "Consultant Dermatologist",
    quote:
      "Managing my weekly schedules and publishing available slots is clean and predictable. I can focus on patients instead of phone coordination.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="border-t border-border/50 bg-muted/20">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center space-y-2">
          <p className="text-xs font-semibold tracking-wider text-primary uppercase">
            Patient &amp; Doctor Stories
          </p>
          <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Trusted Across Every Consultation
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <Card key={item.name} className="bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5">
              <CardContent className="flex h-full flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="size-3.5 fill-current" />
                      ))}
                    </div>
                    <Quote className="size-4 text-primary/40" />
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="border-t border-border/60 pt-4">
                  <p className="font-heading text-sm font-semibold text-foreground">
                    {item.name}
                  </p>
                  <p className="text-xs text-primary">{item.context}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
