"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { company } from "@/data/company";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", id: "hero" },
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Why Us", id: "why-us" },
  { label: "Contact", id: "contact" },
] as const;

type SectionId = (typeof NAV_LINKS)[number]["id"];

export function Navbar({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<SectionId>("hero");

  useEffect(() => {
    const handleScroll = (): void => {
      setScrolled(window.scrollY > 80);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    const lenis = window.lenisScroller;
    lenis?.on("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      lenis?.off("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ids = NAV_LINKS.map((link) => link.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const inView = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (inView[0]) {
          setActive(inView[0].target.id as SectionId);
        }
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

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

  function handleNavClick(event: React.MouseEvent<HTMLAnchorElement>, id: SectionId) {
    event.preventDefault();
    scrollToSection(id);
    setOpen(false);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${id}`);
    }
  }

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[90] border-b transition-[border-color,background-color,backdrop-filter,box-shadow] duration-500",
          scrolled || open
            ? "border-accent-gold/20 bg-background/90 shadow-[inset_0_-1px_0_rgba(201,169,97,0.18)] backdrop-blur-3xl"
            : "border-border/20 bg-background/42 backdrop-blur-md",
          className,
        )}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-6 py-5 md:px-12 lg:gap-8">
          <a
            aria-label={`${company.name} home`}
            className="leading-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-gold"
            data-cursor="grow"
            href="#hero"
            onClick={(event) => handleNavClick(event, "hero")}
          >
            <p className="font-serif text-lg tracking-[0.28em] text-foreground">
              {company.shortName}
            </p>
            <p className="text-[11px] uppercase tracking-[0.26em] text-muted">
              Builder &amp; Developer
            </p>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id;
              return (
                <a
                  key={link.id}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative text-[12px] font-medium uppercase tracking-[0.26em] transition-colors",
                    isActive
                      ? "text-foreground"
                      : scrolled || open
                      ? "text-muted hover:text-foreground"
                      : "text-foreground/80 hover:text-foreground",
                  )}
                  data-cursor="grow"
                  href={`#${link.id}`}
                  onClick={(event) => handleNavClick(event, link.id)}
                >
                  {link.label}
                  {isActive ? (
                    <motion.span
                      aria-hidden
                      layoutId="navbar-active"
                      className="absolute -bottom-2 left-0 right-0 mx-auto h-[2px] w-6 rounded-full bg-accent-gold"
                      transition={{ duration: reduceMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />

            <a
              className={cn(
                "hidden rounded-full bg-accent-gold px-6 py-2 text-[11px] font-semibold uppercase tracking-[0.22em]",
                "text-background transition duration-[250ms] hover:-translate-y-0.5 hover:shadow-gold-glow lg:inline-flex",
              )}
              data-cursor="grow"
              href="#contact"
              onClick={(event) => handleNavClick(event, "contact")}
            >
              Book a Visit
            </a>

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
                opacity: 1,
                y: 0,
              }}
              className="fixed inset-x-0 bottom-0 top-[5.5rem] z-10 flex flex-col overflow-y-auto overscroll-contain border-t border-accent-gold/25 bg-background/96 px-7 py-10 shadow-[inset_0_1px_0_rgba(201,169,97,0.12)] backdrop-blur-xl"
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
                {NAV_LINKS.map((link, index) => {
                  const isActive = active === link.id;
                  return (
                    <motion.div
                      key={link.id}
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
                      <a
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          "flex min-h-[44px] items-center justify-between rounded-xl px-4 py-3 text-[13px]",
                          "font-semibold uppercase tracking-[0.26em]",
                          isActive
                            ? "bg-accent-gold/10 text-foreground"
                            : "text-foreground transition hover:bg-accent-gold/10",
                        )}
                        href={`#${link.id}`}
                        onClick={(event) => handleNavClick(event, link.id)}
                      >
                        {link.label}
                        <span aria-hidden className="text-xs text-accent-gold">
                          ◆
                        </span>
                      </a>
                    </motion.div>
                  );
                })}
              </div>

              <a
                className="mt-6 flex min-h-[44px] w-full items-center justify-center rounded-full bg-accent-gold px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-background"
                href="#contact"
                onClick={(event) => handleNavClick(event, "contact")}
              >
                Book a Visit
              </a>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
