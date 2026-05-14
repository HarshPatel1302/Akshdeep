import Link from "next/link";

import { BackToTop } from "@/components/layout/BackToTop";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

import { company } from "@/data/company";

export function Footer() {
  const fullAddress = [
    company.address.line1,
    company.address.line2,
    company.address.line3,
    `${company.address.city}, ${company.address.state} ${company.address.pincode}`,
    company.address.country,
  ].join(" · ");

  const mapHref =
    "https://www.google.com/maps/search/?api=1&query=Sector+7+Kharghar+Navi+Mumbai+410210";

  return (
    <footer aria-labelledby="footer-heading" className="relative isolate overflow-hidden border-t border-border/35 bg-background">
      <h2 className="sr-only" id="footer-heading">
        Site footer
      </h2>

      {/* Opacity must use opacity-* — Tailwind /alpha on var(--foreground) does nothing */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <span
          className="absolute bottom-0 left-0 select-none font-serif leading-none whitespace-nowrap text-foreground -translate-x-[2%] translate-y-[18%] opacity-[0.03]"
          style={{ fontSize: "clamp(3.25rem, 8vw, 9rem)" }}
        >
          AKSHDEEP
        </span>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:px-12 xl:grid-cols-4">
        <div className="space-y-4">
          <p className="font-serif text-xl tracking-[0.24em] text-foreground">{company.shortName}</p>
          <p className="text-sm text-muted">{company.tagline}</p>
          <p className="text-sm leading-relaxed text-muted">{fullAddress}</p>

          <div className="flex gap-4 pt-2 text-muted">
            <a aria-label="Facebook" className="hover:text-accent-gold" href={company.social.facebook}>
              <Facebook className="h-5 w-5" aria-hidden />
            </a>
            <a aria-label="Instagram" className="hover:text-accent-gold" href={company.social.instagram}>
              <Instagram className="h-5 w-5" aria-hidden />
            </a>
            <a aria-label="LinkedIn" className="hover:text-accent-gold" href={company.social.linkedin}>
              <Linkedin className="h-5 w-5" aria-hidden />
            </a>
            <a aria-label="YouTube" className="hover:text-accent-gold" href={company.social.youtube}>
              <Youtube className="h-5 w-5" aria-hidden />
            </a>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-accent-gold">Quick Links</p>
          <nav aria-label="Footer quick links" className="flex flex-col gap-2 text-sm text-muted">
            <Link className="hover:text-foreground" href="/">
              Home
            </Link>
            <Link className="hover:text-foreground" href="/#about">
              About
            </Link>
            <Link className="hover:text-foreground" href="/#projects">
              Projects
            </Link>
            <Link className="hover:text-foreground" href="/#contact">
              Contact
            </Link>
            <Link className="hover:text-foreground" href="/privacy">
              Privacy
            </Link>
            <Link className="hover:text-foreground" href="/terms">
              Terms
            </Link>
          </nav>
        </div>

        <div className="space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-accent-gold">Get in touch</p>
          <div className="flex flex-col gap-2 text-sm">
            {company.phones.map((phone) => (
              <a
                key={phone}
                className="text-muted transition hover:text-foreground"
                href={`tel:${phone.replace(/\s+/g, "")}`}
              >
                {phone}
              </a>
            ))}
          </div>
          <a className="text-sm text-muted transition hover:text-foreground" href={`mailto:${company.email}`}>
            {company.email}
          </a>
        </div>

        <div className="space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-accent-gold">Hours & Visit</p>
          <p className="text-sm text-muted">{company.hours}</p>

          <Link
            className="group relative block overflow-hidden rounded-2xl border border-accent-gold/35 bg-gradient-to-br from-accent-deep via-surface to-background"
            href={mapHref}
            prefetch={false}
            rel="noreferrer noopener"
            target="_blank"
          >
            <svg
              aria-hidden
              className="aspect-[16/11] h-auto w-full"
              role="presentation"
              viewBox="0 0 560 340"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="ocean" x1="0" x2="560" y1="0" y2="340">
                  <stop stopColor="#0b1120" />
                  <stop offset="1" stopColor="#111827" />
                </linearGradient>
              </defs>
              <rect fill="url(#ocean)" height="340" width="560" />
              <path
                d="M0 240 C120 260 340 230 560 275 L560 340 L0 340 Z"
                fill="#1f2937"
                opacity=".55"
              />
              <circle cx="296" cy="184" fill="#c9a961" r="6.5" stroke="#f8f7f1" strokeWidth="2">
                <title>Kharghar office</title>
              </circle>
              <circle cx="320" cy="210" opacity=".85" r="54" stroke="#c9a961" strokeWidth="2" strokeOpacity=".45" />

              <text fill="#ede7dd" fontFamily='var(--font-playfair)' fontSize="26" opacity=".75" x="40" y="70">
                Kharghar
              </text>
            </svg>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-transparent opacity-95" />

            <p className="absolute bottom-5 left-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-foreground transition group-hover:text-accent-gold">
              Visit Us → Google Maps
            </p>
          </Link>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl border-t border-border/35 px-6 py-10 text-[11px] uppercase tracking-[0.18em] text-muted md:px-12">
        © {new Date().getFullYear()} {company.name}. All rights reserved. ·{" "}
        <span>MahaRERA Registered</span> · <span>Designed with care</span>
      </div>

      <BackToTop />
    </footer>
  );
}
