"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, X } from "lucide-react";
import Container from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { primaryNavLinks } from "@/constants/navigation";
import AuthNav from "@/components/layout/navbar/AuthNav";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <Container>
        <nav
          className="flex h-16 items-center justify-between"
          aria-label="Primary"
        >
          {/* Logo */}
          <Link
            href="/"
            className="text-2xl font-bold text-primary focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 rounded-md"
          >
            <span aria-hidden="true">🐾</span> PawGuard
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            {primaryNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-primary",
                  "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  isActive(link.href)
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <AuthNav />
            <Link
              href="/donate"
              className={cn(
                buttonVariants(),
                "hidden gap-1.5 bg-emerald-500 text-white hover:bg-emerald-400 sm:inline-flex"
              )}
            >
              <Heart className="size-4" aria-hidden="true" />
              Donate
            </Link>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className={cn(
                "inline-flex size-10 items-center justify-center rounded-lg border border-border transition-colors lg:hidden",
                "hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              )}
            >
              {mobileOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </Container>

      {/* Mobile navigation */}
      <div
        id="mobile-navigation"
        className={cn(
          "border-t border-border bg-background lg:hidden",
          mobileOpen ? "block" : "hidden"
        )}
      >
        <Container>
          <div className="flex flex-col gap-1 py-4">
            {primaryNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "rounded-lg px-4 py-3 text-sm font-medium transition-colors hover:bg-muted",
                  "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  isActive(link.href) ? "text-primary" : "text-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/donate"
              className={cn(
                buttonVariants(),
                "mt-2 inline-flex gap-1.5 bg-emerald-500 text-white hover:bg-emerald-400"
              )}
            >
              <Heart className="size-4" aria-hidden="true" />
              Donate
            </Link>
            <AuthNav mobile />
          </div>
        </Container>
      </div>
    </header>
  );
}
