import { Mail, MapPin, PhoneCall, ShieldCheck } from "lucide-react";
import Link from "next/link";
import Logo from "@/assets/svg/Logo";

const FOOTER_LINKS = {
  platform: [
    { label: "Find a Doctor", href: "/doctors" },
    { label: "About Us", href: "/about-us" },
    { label: "Patient Portal", href: "/dashboard" },
    { label: "Join as a Doctor", href: "/apply" },
  ],
  specialties: [
    { label: "Cardiology", href: "/doctors?specialization=Cardiology" },
    { label: "Neurology", href: "/doctors?specialization=Neurology" },
    { label: "Dermatology", href: "/doctors?specialization=Dermatology" },
    { label: "Pediatrics", href: "/doctors?specialization=Pediatrics" },
  ],
  account: [
    { label: "Sign In", href: "/login" },
    { label: "Patient Registration", href: "/register" },
    { label: "Doctor Portal", href: "/doctor" },
    { label: "My Appointments", href: "/dashboard/my-appointments" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-border/60 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Logo />
              <div className="flex flex-col">
                <span className="font-heading text-lg font-bold tracking-tight text-foreground leading-none">
                  PH Healthcare
                </span>
                <span className="text-[10px] font-medium tracking-wider text-primary uppercase">
                  Telehealth &amp; Care
                </span>
              </div>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Connecting patients with verified medical specialists through
              instant slot booking, AI-assisted doctor discovery, and secure
              online consultations.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary">
              <ShieldCheck className="size-4" />
              Verified &amp; Licensed Medical Network
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <div>
              <h3 className="font-heading text-sm font-semibold text-foreground">
                Platform
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_LINKS.platform.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-heading text-sm font-semibold text-foreground">
                Specialties
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_LINKS.specialties.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-heading text-sm font-semibold text-foreground">
                Portals
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_LINKS.account.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-heading text-sm font-semibold text-foreground">
              Care Support
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <PhoneCall className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>24/7 Patient Helpline: +880 1700-000000</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>support@ph-healthcare.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>Dhaka, Bangladesh</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} PH Healthcare. All rights
            reserved.
          </p>
          <p>
            Medical advice provided by verified specialists. For emergencies,
            contact local emergency services immediately.
          </p>
        </div>
      </div>
    </footer>
  );
}
