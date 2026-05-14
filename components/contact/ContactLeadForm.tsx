"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/Button";
import { useEnquiry } from "@/components/contact/EnquiryContext";
import { contactProjectSlugs, contactSchema, type ContactPayload } from "@/lib/contact-schema";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

type Props = {
  lockedProjectSlug?: string;
};

const NAMED_SLUG_SET = new Set<string>(contactProjectSlugs);

export function ContactLeadForm({ lockedProjectSlug }: Props) {
  const [submitting, setSubmitting] = useState(false);
  const { pendingSlug, consume } = useEnquiry();

  const selectableProjects = useMemo(
    () =>
      lockedProjectSlug
        ? projects.filter((project) => project.slug === lockedProjectSlug)
        : projects.filter((project) => NAMED_SLUG_SET.has(project.slug)),
    [lockedProjectSlug],
  );

  const defaultSlug =
    lockedProjectSlug ?? selectableProjects[0]?.slug ?? contactProjectSlugs[0];

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    setFocus,
    formState: { errors },
  } = useForm<ContactPayload>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      email: "",
      fullName: "",
      message: "",
      phone: "",
      projectSlug: defaultSlug,
    },
  });

  const lastAppliedSlug = useRef<string | null>(null);

  useEffect(() => {
    if (!pendingSlug) return;
    if (!NAMED_SLUG_SET.has(pendingSlug)) {
      consume();
      return;
    }
    if (lastAppliedSlug.current === pendingSlug) return;

    lastAppliedSlug.current = pendingSlug;
    setValue("projectSlug", pendingSlug, { shouldValidate: false });

    const focusTimer = window.setTimeout(() => {
      setFocus("fullName");
    }, 350);

    consume();

    return () => window.clearTimeout(focusTimer);
  }, [pendingSlug, consume, setValue, setFocus]);

  async function onSubmit(values: ContactPayload) {
    setSubmitting(true);

    try {
      const payload: ContactPayload = lockedProjectSlug
        ? { ...values, projectSlug: lockedProjectSlug }
        : values;

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data: unknown = await response.json();
      const confirmed =
        typeof data === "object" && data !== null && Boolean((data as { ok?: boolean }).ok);

      if (!response.ok || !confirmed) {
        toast.error("Please verify the highlighted fields.");
        throw new Error("Validation failed");
      }

      toast.success("Thank you — we will get back to you the same day.");

      reset({
        email: "",
        fullName: "",
        phone: "",
        message: "",
        projectSlug: lockedProjectSlug ?? payload.projectSlug,
      });
    } catch {
      toast.error("Unable to submit right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "mt-2 min-h-[44px] w-full rounded-2xl border border-border bg-background px-5 py-3 text-[15px] outline-none focus-visible:ring-2 focus-visible:ring-accent-gold";

  return (
    <form className={cn("space-y-6")} noValidate onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label
          className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted"
          htmlFor="full-name"
        >
          Full Name
        </label>
        <input
          id="full-name"
          {...register("fullName")}
          autoComplete="name"
          aria-invalid={Boolean(errors.fullName)}
          className={inputClass}
        />
        {errors.fullName?.message ? (
          <p className="mt-2 text-sm text-red-300">{errors.fullName.message}</p>
        ) : null}
      </div>

      <div>
        <label
          className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted"
          htmlFor="phone-number"
        >
          Phone
        </label>
        <input
          id="phone-number"
          {...register("phone")}
          aria-invalid={Boolean(errors.phone)}
          autoComplete="tel"
          inputMode="numeric"
          maxLength={10}
          placeholder="XXXXXXXXXX"
          type="tel"
          className={inputClass}
        />
        {errors.phone?.message ? (
          <p className="mt-2 text-sm text-red-300" role="alert">
            {errors.phone.message}
          </p>
        ) : null}
      </div>

      <div>
        <label
          className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted"
          htmlFor="email-address"
        >
          Email
        </label>
        <input
          id="email-address"
          {...register("email")}
          aria-invalid={Boolean(errors.email)}
          autoComplete="email"
          inputMode="email"
          type="email"
          className={inputClass}
        />
        {errors.email?.message ? (
          <p className="mt-2 text-sm text-red-300">{errors.email.message}</p>
        ) : null}
      </div>

      <div>
        <label
          className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted"
          htmlFor="project-choice"
        >
          Project Interested In
        </label>
        <select
          id="project-choice"
          {...register("projectSlug")}
          aria-disabled={Boolean(lockedProjectSlug)}
          disabled={Boolean(lockedProjectSlug)}
          className={cn(inputClass, "disabled:opacity-85")}
        >
          {selectableProjects.map((project) => (
            <option key={project.slug} value={project.slug}>
              {project.name}
            </option>
          ))}
        </select>
        {errors.projectSlug?.message ? (
          <p className="mt-2 text-sm text-red-300">{errors.projectSlug.message}</p>
        ) : null}
      </div>

      <div>
        <label
          className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted"
          htmlFor="message-copy"
        >
          Message
        </label>
        <textarea
          id="message-copy"
          {...register("message")}
          aria-invalid={Boolean(errors.message)}
          rows={6}
          className={cn(inputClass, "min-h-[160px] rounded-[28px] py-4")}
        />
        {errors.message?.message ? (
          <p className="mt-2 text-sm text-red-300" role="alert">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <Button className={cn("min-h-[44px] w-full")} disabled={submitting} type="submit" variant="primary">
        {submitting ? "Sending…" : "Submit"}
      </Button>
    </form>
  );
}
