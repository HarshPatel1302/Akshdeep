import Link from "next/link";

import { company } from "@/data/company";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center gap-10 bg-background px-6 py-32 text-center md:px-12">
      <p className="text-[12px] font-semibold uppercase tracking-[0.32em] text-accent-gold">404</p>
      <div className="space-y-6">
        <h1 className="font-serif text-[clamp(3rem,6vw,6rem)] tracking-tight">
          This skyline is still rendering
        </h1>
        <p className="max-w-2xl text-muted">
          The route you requested is not wired on {company.name}&apos;s refreshed web experience. Let us guide you home.
        </p>
      </div>
      <div className="flex flex-wrap gap-4">
        <Button href="/" variant="primary" data-cursor="grow">
          Return home
        </Button>

        <Link
          className="inline-flex items-center justify-center rounded-full border border-accent-gold/40 px-8 py-3 text-[12px] font-semibold uppercase tracking-[0.24em] text-foreground transition hover:-translate-y-0.5 hover:shadow-gold-glow"
          href="/#contact"
          data-cursor="grow"
        >
          Talk to us
        </Link>
      </div>
    </main>
  );
}
