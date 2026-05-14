"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";

const LOCATIONS = [
  {
    name: "Kharghar",
    coords: [19.0473, 73.0686] as [number, number],
    count: 3,
    note: "Our HQ + flagship developments",
  },
  {
    name: "Panvel",
    coords: [18.9894, 73.1175] as [number, number],
    count: 2,
    note: "Connectivity to Mumbai–Pune Expressway",
  },
  {
    name: "Taloja",
    coords: [19.0833, 73.0833] as [number, number],
    count: 1,
    note: "Emerging industrial-residential belt",
  },
  {
    name: "Kalamboli",
    coords: [19.0333, 73.1] as [number, number],
    count: 1,
    note: "Logistics hub adjacency",
  },
  {
    name: "Ulwe",
    coords: [18.9833, 73.0167] as [number, number],
    count: 1,
    note: "Future airport-adjacent growth",
  },
  {
    name: "Kamothe",
    coords: [19.0167, 73.0967] as [number, number],
    count: 0,
    note: "Upcoming acquisition",
  },
];

const NAVI_MUMBAI_CENTER: [number, number] = [19.033, 73.03];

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

          {LOCATIONS.map((loc) => (
            <CircleMarker
              center={loc.coords}
              key={loc.name}
              pathOptions={{
                color: loc.count > 0 ? "#C9A961" : "#9AA3B2",
                fillColor: loc.count > 0 ? "#C9A961" : "transparent",
                fillOpacity: 0.45,
                weight: 2,
              }}
              radius={loc.count > 0 ? 10 + loc.count * 2 : 7}
            >
              <Tooltip direction="top" offset={[0, -8]} opacity={1}>
                <strong>{loc.name}</strong>
                <br />
                {loc.count > 0
                  ? `${loc.count} project${loc.count > 1 ? "s" : ""}`
                  : "Coming soon"}
              </Tooltip>
              <Popup>
                <div style={{ fontSize: 13 }}>
                  <strong>{loc.name}</strong>
                  <p style={{ margin: "4px 0 0", fontSize: 11, color: "#9aa3b2" }}>{loc.note}</p>
                </div>
              </Popup>
            </CircleMarker>
          ))}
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
            <div className="space-y-4">
              <Eyebrow>09 — Where We Build</Eyebrow>
              <h2
                className="font-serif text-[clamp(2rem,4vw,3.45rem)] leading-tight"
                id="locations-heading"
              >
                Rooted across Navi Mumbai&apos;s growth corridors.
              </h2>
              <GoldDivider />
              <p className="text-muted leading-relaxed">
                From our Kharghar headquarters, our developments stretch across the
                Panvel–Kalamboli–Taloja belt — the fastest-appreciating residential corridor
                in MMR, anchored by the upcoming Navi Mumbai International Airport and the
                Mumbai Trans-Harbour Link.
              </p>
            </div>

            <ul className="space-y-0">
              {LOCATIONS.filter((l) => l.count > 0).map((l, i) => (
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
                    {l.count}&nbsp;{l.count === 1 ? "project" : "projects"}
                  </span>
                </li>
              ))}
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
