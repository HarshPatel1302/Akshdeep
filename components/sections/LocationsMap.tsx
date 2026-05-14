"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { RevealHeading } from "@/components/ui/RevealHeading";
import { projects } from "@/data/projects";

type Location = {
  name: string;
  coords: [number, number];
  note: string;
};

const LOCATIONS: Location[] = [
  {
    name: "Panvel",
    coords: [18.9894, 73.1175],
    note: "Largest delivery footprint — 4 completed homes and 2 upcoming redevelopment projects.",
  },
  {
    name: "Roadpali",
    coords: [19.0094, 73.0989],
    note: "Heritage Heights, Skyline One, The Springs Two.",
  },
  {
    name: "Kalamboli",
    coords: [19.0333, 73.1],
    note: "Evergreen Residency, plus Eternia (upcoming redevelopment).",
  },
  {
    name: "Vichimbe",
    coords: [19.022, 73.128],
    note: "Green Tower.",
  },
  {
    name: "Adhai Panvel",
    coords: [18.974, 73.095],
    note: "Grand Township.",
  },
];

type LocationCounts = { completed: number; upcoming: number };

const countsByLocation = projects.reduce<Record<string, LocationCounts>>((acc, project) => {
  const bucket = (acc[project.location] ??= { completed: 0, upcoming: 0 });
  if (project.status === "Completed") bucket.completed += 1;
  else if (project.status === "Upcoming") bucket.upcoming += 1;
  return acc;
}, {});

function countsFor(name: string): LocationCounts {
  return countsByLocation[name] ?? { completed: 0, upcoming: 0 };
}

const NAVI_MUMBAI_CENTER: [number, number] = [19.0, 73.08];

export function LocationsMap() {
  const [mounted, setMounted] = useState(false);
  const [Map, setMap] = useState<React.ReactNode>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    async function loadMap() {
      const L = (await import("leaflet")).default;
      const { MapContainer, TileLayer, CircleMarker, Tooltip, Popup, ZoomControl } =
        await import("react-leaflet");

      // Fix default icon paths that break in webpack bundles
      // @ts-expect-error leaflet internals
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "/leaflet/marker-icon-2x.png",
        iconUrl: "/leaflet/marker-icon.png",
        shadowUrl: "/leaflet/marker-shadow.png",
      });

      const mapEl = (
        <MapContainer
          attributionControl={false}
          center={NAVI_MUMBAI_CENTER}
          scrollWheelZoom={false}
          style={{ height: "100%", width: "100%", background: "var(--background)" }}
          zoom={11}
          zoomControl={false}
        >
          <TileLayer
            subdomains={["a", "b", "c", "d"]}
            url="https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png"
          />
          <TileLayer
            opacity={0.55}
            subdomains={["a", "b", "c", "d"]}
            url="https://{s}.basemaps.cartocdn.com/dark_only_labels/{z}/{x}/{y}{r}.png"
          />
          <ZoomControl position="bottomright" />

          {LOCATIONS.map((loc) => {
            const { completed, upcoming } = countsFor(loc.name);
            const hasAny = completed + upcoming > 0;
            return (
              <CircleMarker
                center={loc.coords}
                key={loc.name}
                pathOptions={{
                  color: hasAny ? "#C9A961" : "#9AA3B2",
                  fillColor: hasAny ? "#C9A961" : "transparent",
                  fillOpacity: 0.45,
                  weight: 2,
                }}
                radius={hasAny ? 10 + (completed + upcoming) * 2 : 7}
              >
                <Tooltip direction="top" offset={[0, -8]} opacity={1}>
                  <strong>{loc.name}</strong>
                  <br />
                  {completed} completed
                  {upcoming ? ` · ${upcoming} upcoming` : ""}
                </Tooltip>
                <Popup>
                  <div style={{ fontSize: 13 }}>
                    <strong>{loc.name}</strong>
                    <p style={{ margin: "4px 0 0", fontSize: 11, color: "#9aa3b2" }}>{loc.note}</p>
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}
        </MapContainer>
      );

      setMap(mapEl);
    }

    loadMap();
  }, [mounted]);

  return (
    <section
      aria-labelledby="locations-heading"
      className="border-y border-border/35 bg-background px-6 py-16 md:px-12 md:py-32"
      id="locations"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-start lg:gap-20">

          {/* ── Left: context copy + project list ── */}
          <div className="space-y-8">
            <Reveal stagger className="space-y-4">
              <RevealItem>
                <Eyebrow>09 — Where we build</Eyebrow>
              </RevealItem>
              <RevealHeading
                as="h2"
                className="font-serif text-[clamp(2rem,4vw,3.45rem)] leading-tight"
                id="locations-heading"
                text="Built across Navi Mumbai."
              />
              <RevealItem>
                <GoldDivider />
              </RevealItem>
              <RevealItem>
                <p className="leading-relaxed text-muted">
                  From our head office in Kharghar, we have delivered homes across Panvel, Roadpali,
                  Kalamboli, Vichimbe and Adhai Panvel. Three more redevelopment projects are now
                  underway.
                </p>
              </RevealItem>
            </Reveal>

            <ul className="space-y-0">
              {LOCATIONS.map((l, i) => {
                const { completed, upcoming } = countsFor(l.name);
                return (
                  <li
                    className="flex items-baseline justify-between border-b border-border/50 py-3 last:border-transparent"
                    key={l.name}
                  >
                    <span className="font-medium text-foreground">
                      <span className="mr-3 text-[10px] text-muted tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {l.name}
                    </span>
                    <span className="tabular-nums text-accent-gold">
                      {completed}&nbsp;completed
                      {upcoming ? ` · ${upcoming} upcoming` : ""}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* ── Right: real Leaflet map ── */}
          <motion.div
            className="relative h-[380px] w-full overflow-hidden rounded-2xl border border-border/55 shadow-[0_24px_80px_rgba(0,0,0,0.35)] lg:aspect-[4/5] lg:h-auto lg:min-h-0"
            data-lenis-prevent=""
            initial={{ opacity: 0, y: 32 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ margin: "-100px", once: true }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            {Map}

            {!mounted && (
              <div className="flex h-full w-full items-center justify-center bg-surface">
                <span className="text-[11px] uppercase tracking-[0.3em] text-muted">Loading map…</span>
              </div>
            )}

            {/* Corner brackets for editorial framing */}
            <span aria-hidden className="pointer-events-none absolute left-3 top-3 z-[500] h-6 w-6 border-l-2 border-t-2 border-accent-gold/60" />
            <span aria-hidden className="pointer-events-none absolute right-3 top-3 z-[500] h-6 w-6 border-r-2 border-t-2 border-accent-gold/60" />
            <span aria-hidden className="pointer-events-none absolute bottom-3 left-3 z-[500] h-6 w-6 border-b-2 border-l-2 border-accent-gold/60" />
            <span aria-hidden className="pointer-events-none absolute bottom-3 right-3 z-[500] h-6 w-6 border-b-2 border-r-2 border-accent-gold/60" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
