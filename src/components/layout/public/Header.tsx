"use client";

import { useQueryClient } from "@tanstack/react-query";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  Stethoscope,
  UserPlus,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "@/assets/svg/Logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/components/ui/toast";
import { useGetMe, useLogout } from "@/hooks";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types";

const NAV_ROUTES = [
  { name: "Home", url: "/" },
  { name: "Find Doctors", url: "/doctors" },
  { name: "About Us", url: "/about-us" },
];

const DASHBOARD_ROUTE: Record<UserRole, string> = {
  SUPER_ADMIN: "/admin",
  ADMIN: "/admin",
  DOCTOR: "/doctor",
  PATIENT: "/dashboard",
};

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const { data, isLoading } = useGetMe();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();
  const queryClient = useQueryClient();

  const user = data?.data;
  const role: UserRole | undefined = user?.role;

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => {
        toast.add({
          title: "Signed out",
          description: "You have been logged out safely.",
          type: "success",
        });
        queryClient.removeQueries({ queryKey: ["user"] });
        setMobileOpen(false);
      },
      onError: () => {
        toast.add({
          title: "Logout failed",
          description: "Something went wrong while logging out.",
          type: "error",
        });
      },
    });
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 transition-opacity hover:opacity-90"
        >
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

        <nav className="hidden md:flex items-center gap-1">
          {NAV_ROUTES.map((route) => {
            const isActive =
              route.url === "/"
                ? pathname === "/"
                : pathname.startsWith(route.url);

            return (
              <Link
                key={route.url}
                href={route.url}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {route.name}
              </Link>
            );
          })}

          {!role && (
            <Link
              href="/apply"
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                pathname.startsWith("/apply")
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              Join as Doctor
            </Link>
          )}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          {isLoading ? (
            <Skeleton className="h-9 w-32 rounded-full" />
          ) : user && role ? (
            <>
              <Button
                variant="outline"
                size="sm"
                render={<Link href={DASHBOARD_ROUTE[role]} />}
                nativeButton={false}
              >
                <LayoutDashboard className="size-4 text-primary" />
                Dashboard
              </Button>
              <Button
                onClick={handleLogout}
                variant="ghost"
                size="sm"
                disabled={isLoggingOut}
                className="text-muted-foreground hover:text-destructive"
              >
                <LogOut className="size-4" />
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="ghost"
                size="sm"
                render={<Link href="/login">Sign in</Link>}
                nativeButton={false}
              >
                Sign in
              </Button>
              <Button
                size="sm"
                render={<Link href="/register">Get Started</Link>}
                nativeButton={false}
              >
                Get Started
              </Button>
            </>
          )}
        </div>

        <div className="flex md:hidden items-center gap-2">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button variant="outline" size="icon" aria-label="Open menu" />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <SheetHeader className="border-b border-border/60 pb-4">
                <SheetTitle className="flex items-center gap-2.5 text-left">
                  <Logo />
                  <span>PH Healthcare</span>
                </SheetTitle>
              </SheetHeader>

              <div className="flex flex-col gap-1 p-4">
                {NAV_ROUTES.map((route) => {
                  const isActive =
                    route.url === "/"
                      ? pathname === "/"
                      : pathname.startsWith(route.url);

                  return (
                    <Link
                      key={route.url}
                      href={route.url}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "text-foreground hover:bg-muted",
                      )}
                    >
                      {route.name}
                    </Link>
                  );
                })}

                {!role && (
                  <Link
                    href="/apply"
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                      pathname.startsWith("/apply")
                        ? "bg-primary/10 text-primary"
                        : "text-foreground hover:bg-muted",
                    )}
                  >
                    <Stethoscope className="size-4 text-primary" />
                    Join as Doctor
                  </Link>
                )}
              </div>

              <div className="mt-auto border-t border-border/60 p-4 space-y-2.5">
                {isLoading ? (
                  <Skeleton className="h-10 w-full rounded-full" />
                ) : user && role ? (
                  <>
                    <div className="rounded-xl bg-muted/60 px-3 py-2 text-xs">
                      <p className="font-medium text-foreground truncate">
                        {user.name}
                      </p>
                      <p className="text-muted-foreground capitalize">
                        {role.toLowerCase().replace("_", " ")}
                      </p>
                    </div>
                    <Button
                      className="w-full"
                      render={<Link href={DASHBOARD_ROUTE[role]} />}
                      nativeButton={false}
                      onClick={() => setMobileOpen(false)}
                    >
                      <LayoutDashboard className="size-4" />
                      Go to Dashboard
                    </Button>
                    <Button
                      onClick={handleLogout}
                      variant="destructive"
                      className="w-full"
                      disabled={isLoggingOut}
                    >
                      <LogOut className="size-4" />
                      Logout
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      variant="outline"
                      className="w-full"
                      render={<Link href="/login">Sign in</Link>}
                      nativeButton={false}
                      onClick={() => setMobileOpen(false)}
                    >
                      Sign in
                    </Button>
                    <Button
                      className="w-full"
                      render={<Link href="/register" />}
                      nativeButton={false}
                      onClick={() => setMobileOpen(false)}
                    >
                      <UserPlus className="size-4" />
                      Create Account
                    </Button>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
