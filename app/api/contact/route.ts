import { NextResponse } from "next/server";

import { contactSchema, contactCtaSchema } from "@/lib/contact-schema";

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: Request) {
  try {
    const raw: unknown = await request.json();

    if (!isRecord(raw)) {
      return NextResponse.json({ ok: false, error: "Invalid JSON payload" }, { status: 400 });
    }

    const variantRaw = raw.variant;

    if (variantRaw === "cta") {
      const parsed = contactCtaSchema.safeParse(raw);

      if (!parsed.success) {
        return NextResponse.json(
          {
            ok: false,
            error: parsed.error.flatten().fieldErrors,
          },
          { status: 400 },
        );
      }

      console.info("[akshdeep:contact][cta]", parsed.data.email);

      return NextResponse.json({ ok: true as const }, { status: 200 });
    }

    const parsed = contactSchema.safeParse(raw);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    console.info("[akshdeep:contact][lead]", parsed.data);

    return NextResponse.json({ ok: true as const }, { status: 200 });
  } catch {
    return NextResponse.json({ ok: false, error: "Unable to parse request" }, { status: 400 });
  }
}
