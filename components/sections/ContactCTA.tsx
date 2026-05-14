"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { ChevronRight } from "lucide-react";

import { contactCtaSchema, type ContactCtaPayload } from "@/lib/contact-schema";
import { cn } from "@/lib/utils";

export function ContactCTA() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactCtaPayload>({
    resolver: zodResolver(contactCtaSchema),
    defaultValues: { email: "" },
  });

  async function onSubmit(values: ContactCtaPayload) {
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ variant: "cta", ...values }),
      });

      const data: unknown = await response.json().catch(() => null);

      if (!response.ok) throw new Error("Request failed");

      const okPayload =
        typeof data === "object" && data !== null && "ok" in data
          ? Boolean((data as { ok?: boolean }).ok)
          : false;

      if (!okPayload) throw new Error("Unexpected response");

      toast.success("Thanks — our concierge desk will reply shortly.");
      setSubmitted(true);
      reset();
    } catch {
      toast.error("Unable to submit right now. Please email dineshkalavidi@gmail.com");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      aria-labelledby="contact-cta-heading"
      className="relative isolate overflow-hidden border-y border-accent-gold/30 bg-gradient-to-br from-accent-deep via-surface to-background px-6 py-16 text-foreground md:px-12 md:py-36"
      id="contact-cta"
    >
      {/* Opacity must use opacity-* — Tailwind /alpha on var(--foreground) does nothing */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <span
          className="absolute bottom-0 left-0 select-none font-serif leading-none whitespace-nowrap text-foreground -translate-x-[2%] translate-y-[18%] opacity-[0.03]"
          style={{ fontSize: "clamp(3.25rem, 8vw, 9rem)" }}
        >
          BEGIN
        </span>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-14 lg:flex-row lg:items-center lg:justify-between">
        {/* Left */}
        <div className="max-w-3xl space-y-5">
          <p className="text-[12px] font-semibold uppercase tracking-[0.36em] text-accent-gold">
            10 — Begin
          </p>
          <h2
            className="font-serif leading-[0.93] max-sm:text-[clamp(2.35rem,6.5vw,4rem)] sm:text-[clamp(3rem,7vw,6rem)]"
            id="contact-cta-heading"
          >
            Let&apos;s build
            <br />
            your home.
          </h2>
          <p className="max-w-md text-lg text-muted">
            Share one email — we route it to studio leadership instantly.
          </p>
        </div>

        {/* Right — editorial underline form */}
        <div className="w-full max-w-md">
          {submitted ? (
            <p className="font-serif text-xl text-accent-gold">
              ✓ Noted. We&apos;ll be in touch soon.
            </p>
          ) : (
            <form
              aria-label="Email concierge"
              noValidate
              onSubmit={handleSubmit(onSubmit)}
            >
              <label
                className="text-[11px] font-semibold uppercase tracking-[0.3em] text-muted"
                htmlFor="cta-email"
              >
                Your email address
              </label>

              <div className="mt-4 flex min-h-[44px] flex-wrap items-center gap-x-2 gap-y-3 border-b-2 border-accent-gold/60 pb-2 focus-within:border-accent-gold sm:flex-nowrap">
                <input
                  aria-invalid={Boolean(errors.email)}
                  autoComplete="email"
                  className={cn(
                    "min-h-[44px] min-w-0 flex-1 bg-transparent py-2 text-lg text-foreground outline-none placeholder:text-muted/50",
                  )}
                  id="cta-email"
                  inputMode="email"
                  placeholder="your@email.com"
                  type="email"
                  {...register("email")}
                />
                <button
                  aria-label="Submit email"
                  className={cn(
                    "inline-grid h-11 min-h-[44px] w-11 min-w-[44px] shrink-0 place-items-center rounded-full sm:ml-3",
                    "bg-accent-gold text-background transition",
                    "hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(201,169,97,0.45)]",
                    "disabled:cursor-not-allowed disabled:opacity-50",
                  )}
                  disabled={submitting}
                  type="submit"
                >
                  <ChevronRight aria-hidden className="h-5 w-5" />
                </button>
              </div>

              {errors.email ? (
                <p className="mt-2 text-sm text-red-300" role="alert">
                  {errors.email.message}
                </p>
              ) : null}

              <p className="mt-4 text-[11px] text-muted/60">
                No spam. Unsubscribe any time.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
