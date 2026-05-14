"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { company } from "@/data/company";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Why Us", href: "/#why-us" },
  { label: "Contact", href: "/contact" },
] as const;

export function Navbar({ className }: { className?: string }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(() => pathname !== "/");
  const [open, setOpen] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = (): void => {
      setScrolled(window.scrollY > 80 || pathname !== "/");
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    const lenis = window.lenisScroller;
    lenis?.on("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      lenis?.off("scroll", handleScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    function onEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("keydown", onEscape);
    document.body.dataset.menuOpen = "true";

    return () => {
      document.removeEventListener("keydown", onEscape);
      delete document.body.dataset.menuOpen;
    };
  }, [open]);

  function startHomeHero(event: React.MouseEvent<HTMLAnchorElement>) {
    if (pathname !== "/") return;

    event.preventDefault();
    scrollToSection("hero");
    setOpen(false);
  }

  function startWhy(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
    if (!href.includes("#why-us")) return;
    if (pathname !== "/") return;

    event.preventDefault();
    scrollToSection("why-us");
    setOpen(false);
  }

  function linkColor() {
    if (!isHome || scrolled || open)
      return "text-muted hover:text-foreground";

    return "text-foreground/80 hover:text-foreground";
  }

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[90] border-b transition-[border-color,background-color,backdrop-filter,box-shadow] duration-500",
          scrolled || !isHome || open
            ? "border-accent-gold/20 bg-background/90 shadow-[inset_0_-1px_0_rgba(201,169,97,0.18)] backdrop-blur-3xl"
            : "border-border/20 bg-background/42 backdrop-blur-md",
          className,
        )}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-6 py-5 md:px-12 lg:gap-8">
          <Link
            aria-label={`${company.name} home`}
            className="leading-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-gold"
            data-cursor="grow"
            href="/"
          >
            <p className="font-serif text-lg tracking-[0.28em] text-foreground">
              {company.shortName}
            </p>
            <p className="text-[11px] uppercase tracking-[0.26em] text-muted">
              Builder &amp; Developer
            </p>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                className={cn(
                  "text-[12px] font-medium uppercase tracking-[0.26em] transition-colors",
                  linkColor(),
                )}
                data-cursor="grow"
                href={link.href}
                onClick={(event) => {
                  if (link.label === "Home") startHomeHero(event);
                  startWhy(event, link.href);
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />

            <Link
              className={cn(
                "hidden rounded-full bg-accent-gold px-6 py-2 text-[11px] font-semibold uppercase tracking-[0.22em]",
                "text-background transition duration-[250ms] hover:-translate-y-0.5 hover:shadow-gold-glow lg:inline-flex",
              )}
              data-cursor="grow"
              href="/contact"
            >
              Book a Visit
            </Link>

            <button
              aria-controls="mobile-navigation"
              aria-expanded={open}
              className={cn(
                "inline-grid h-11 w-11 place-items-center rounded-full border lg:hidden",
                scrolled || open
                  ? "border-accent-gold/40 bg-surface text-foreground"
                  : "border-white/35 bg-transparent text-foreground",
              )}
              data-cursor="grow"
              type="button"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">Toggle menu</span>
              {open ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence mode="sync">
        {open ? (
          <motion.div
            animate={{ opacity: 1 }}
            aria-modal="true"
            className="fixed inset-0 z-[92] lg:hidden"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            role="dialog"
            transition={{ duration: reduceMotion ? 0 : 0.28 }}
          >
            <button
              aria-label="Dismiss menu backdrop"
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
              type="button"
              onClick={() => setOpen(false)}
            />

            <motion.div
              animate={{
                opacity: reduceMotion ? 1 : 1,
                y: reduceMotion ? 0 : 0,
              }}
              className="fixed inset-x-0 bottom-0 top-[5.5rem] z-10 flex flex-col overflow-y-auto overscroll-contain border-t border-accent-gold/25 bg-background/96 px-7 py-10 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(201,169,97,0.12)]"
              exit={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 12,
              }}
              initial={{ opacity: reduceMotion ? 1 : 0.96, y: reduceMotion ? 0 : 8 }}
              id="mobile-navigation"
              transition={{ duration: reduceMotion ? 0 : 0.35 }}
            >
              <p className="sr-only" id="mobile-navigation-heading">
                Mobile navigation links
              </p>

              <div className="space-y-1">
                {NAV_LINKS.map((link, index) => (
                  <motion.div
                    key={link.label}
                    animate={{ opacity: 1, y: 0 }}
                    initial={{
                      opacity: reduceMotion ? 1 : 0,
                      y: reduceMotion ? 0 : 12,
                    }}
                    transition={{
                      delay: reduceMotion ? 0 : 0.04 * index + 0.05,
                      duration: reduceMotion ? 0 : 0.42,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      className={cn(
                        "flex min-h-[44px] items-center justify-between rounded-xl px-4 py-3 text-[13px]",
                        "font-semibold uppercase tracking-[0.26em]",
                        "text-foreground transition hover:bg-accent-gold/10",
                      )}
                      href={link.href}
                      onClick={(event) => {
                        if (link.label === "Home") startHomeHero(event);
                        startWhy(event, link.href);
                        setOpen(false);
                      }}
                    >
                      {link.label}
                      <span aria-hidden className="text-xs text-accent-gold">
                        ◆
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>

              <Link
                className="mt-6 flex min-h-[44px] w-full items-center justify-center rounded-full bg-accent-gold px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-background"
                href="/contact"
                onClick={() => setOpen(false)}
              >
                Book a Visit
              </Link>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
