"use client";

import Link from "next/link";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "ghost" | "link";
type ButtonSize = "sm" | "md" | "lg";

export type UIButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  className?: string;
  children: React.ReactNode;
} & (
  | ({
      href?: undefined;
    } & React.ButtonHTMLAttributes<HTMLButtonElement>)
  | ({
      href: string;
    } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "children"> &
      Pick<Partial<React.ComponentProps<typeof Link>>, "prefetch">)
);

const SIZE_CLASS: Record<ButtonSize, string> = {
  sm: "px-5 py-2 text-[11px]",
  md: "px-8 py-3 text-sm",
  lg: "px-10 py-4 text-[15px]",
};

export function Button({
  variant = "primary",
  size = "md",
  href,
  className,
  children,
  ...rest
}: UIButtonProps) {
  const sizeClass = SIZE_CLASS[size];

  const liftInteractive =
    "duration-[250ms] ease-out will-change-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-gold";

  const primaryGhostBase =
    "inline-flex items-center justify-center whitespace-nowrap rounded-full font-medium tracking-[0.08em] uppercase";

  const variants: Record<
    ButtonVariant,
    { root: string; hover: string }
  > = {
    primary: {
      root: cn(primaryGhostBase, sizeClass, liftInteractive, "bg-accent-gold text-background"),
      hover: "hover:shadow-gold-glow",
    },
    ghost: {
      root: cn(
        primaryGhostBase,
        sizeClass,
        liftInteractive,
        "border border-accent-gold/55 bg-transparent text-foreground",
      ),
      hover: "hover:border-accent-gold hover:shadow-gold-glow",
    },
    link: {
      root: cn(
        "inline-flex items-center gap-2 font-medium uppercase tracking-[0.14em]",
        size === "sm" && "text-[11px]",
        size === "md" && "text-[13px]",
        size === "lg" && "text-sm",
      ),
      hover:
        "text-accent-gold underline decoration-accent-gold/40 underline-offset-4 hover:decoration-accent-gold",
    },
  };

  const { root: baseRoot, hover } = variants[variant];
  const resolved = cn(
    baseRoot,
    hover,
    variant !== "link" ? liftInteractive : "transition-colors duration-[250ms] ease-out",
    className,
  );

  if (href) {
    const { prefetch = true, ...anchorRest } = rest as Omit<
      React.AnchorHTMLAttributes<HTMLAnchorElement>,
      "href"
    > &
      Partial<Pick<React.ComponentProps<typeof Link>, "prefetch">>;

    return (
      <Link prefetch={prefetch} href={href} className={resolved} {...anchorRest}>
        {children}
      </Link>
    );
  }

  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button type={buttonProps.type ?? "button"} className={resolved} {...buttonProps}>
      {children}
    </button>
  );
}
