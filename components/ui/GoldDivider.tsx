import { Diamond } from "lucide-react";

import { cn } from "@/lib/utils";

export function GoldDivider({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex w-full items-center justify-center gap-4 text-accent-gold/70",
        className,
      )}
      aria-hidden
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-accent-gold/60 to-transparent" />
      <Diamond className="h-3 w-3 fill-accent-gold/80" strokeWidth={0} />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-accent-gold/60 to-transparent" />
    </div>
  );
}
