"use client";

import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

import { useTheme } from "@/components/layout/ThemeProvider";

export function ThemeToggle({ className }: { className?: string }) {
  const { toggleTheme, theme, mounted } = useTheme();

  return (
    <motion.button
      type="button"
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={theme === "light"}
      className={cn(
        "inline-grid h-10 w-10 place-items-center rounded-full border border-accent-gold/30 bg-background/60 text-accent-gold backdrop-blur-md transition-colors duration-[250ms] hover:-translate-y-0.5 hover:border-accent-gold/60 hover:shadow-gold-glow disabled:opacity-70",
        className,
      )}
      data-cursor="grow"
      disabled={!mounted}
      initial={false}
      whileTap={{ scale: 0.95 }}
      onClick={() => toggleTheme()}
    >
      {theme === "dark" ? <Sun className="h-5 w-5" aria-hidden /> : <Moon className="h-5 w-5" aria-hidden />}
    </motion.button>
  );
}
