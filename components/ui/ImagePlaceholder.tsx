import { cn } from "@/lib/utils";

export type ImagePlaceholderAspect =
  | "16/9"
  | "16/11"
  | "4/3"
  | "1/1"
  | "3/4"
  | "21/9"
  | "auto";

export type ImagePlaceholderProps = {
  /** Locked CSS aspect ratio so swapping in real images causes no layout shift. */
  aspectRatio?: ImagePlaceholderAspect;
  /** Label shown in the centre. Defaults to "Image coming soon". */
  label?: string;
  /** Soften the placeholder (used for teaser/secondary cards). */
  muted?: boolean;
  /** Pass true if the placeholder fills an absolute parent (e.g. hero background). */
  fill?: boolean;
  /** Hide the label visually but keep the placeholder structure. */
  hideLabel?: boolean;
  className?: string;
};

export function ImagePlaceholder({
  aspectRatio = "16/9",
  label = "Image coming soon",
  muted = false,
  fill = false,
  hideLabel = false,
  className,
}: ImagePlaceholderProps) {
  return (
    <div
      aria-hidden
      data-image-placeholder
      className={cn(
        "akb-image-placeholder relative isolate overflow-hidden bg-surface-2",
        "ring-1 ring-inset ring-accent-gold/15",
        fill ? "absolute inset-0 h-full w-full" : "w-full",
        muted ? "opacity-70" : "",
        className,
      )}
      style={fill || aspectRatio === "auto" ? undefined : { aspectRatio }}
    >
      <span
        aria-hidden
        className="akb-image-placeholder__shimmer pointer-events-none absolute inset-0"
      />

      {!hideLabel ? (
        <span className="pointer-events-none absolute inset-0 grid place-items-center">
          <span className="font-accent text-[13px] italic tracking-[0.04em] text-muted opacity-80">
            {label}
          </span>
        </span>
      ) : null}
    </div>
  );
}
