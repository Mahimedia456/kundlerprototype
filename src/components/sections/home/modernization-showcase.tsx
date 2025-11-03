"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

/** Content */
const CARDS = [
  {
    id: "privat",
    label: "Privatversicherung",
    kicker: "PRIVATVERSICHERUNG",
    title: "Sicher durch den Alltag gehen.",
    body:
      "Individuelle Absicherung für Recht, Wohnen, Mobilität und Gesundheit. Transparent, flexibel und erweiterbar.",
    href: "/privatversicherung",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "gewerbe",
    label: "Gewerbeversicherung",
    kicker: "GEWERBEVERSICHERUNG",
    title: "Schutz für das, was Ihr Unternehmen stark macht.",
    body:
      "Vom Haftpflicht- bis zum Cyber-Schutz: modulare Lösungen, die mit Ihrem Betrieb mitwachsen.",
    href: "/gewerbeversicherung",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "bau",
    label: "Baufinanzierung",
    kicker: "BAUFINANZIERUNG",
    title: "Der Grundstein für Ihr Zuhause.",
    body:
      "Zinsen, Laufzeiten, Förderungen – wir vergleichen, erklären und begleiten bis zum Einzug.",
    href: "/baufinanzierung",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600&auto=format&fit=crop",
  },
] as const;

/** small helper: clamp(min, ideal, max) based on viewport width */
function clamp(min: number, ideal: number, max: number) {
  return Math.max(min, Math.min(ideal, max));
}

/** track viewport width so offsets/gaps scale with screen */
function useViewportWidth() {
  const [vw, setVw] = useState<number>(
    typeof window === "undefined" ? 1280 : window.innerWidth
  );
  useEffect(() => {
    const onR = () => setVw(window.innerWidth);
    window.addEventListener("resize", onR);
    return () => window.removeEventListener("resize", onR);
  }, []);
  return vw;
}

export default function ModernizationCards() {
  const [active, setActive] = useState("privat");
  const activeIndex = useMemo(
    () => CARDS.findIndex((c) => c.id === active),
    [active]
  );

  /** keyboard nav */
  const onKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const i = activeIndex;
      const next =
        e.key === "ArrowRight"
          ? CARDS[(i + 1) % CARDS.length].id
          : CARDS[(i - 1 + CARDS.length) % CARDS.length].id;
      setActive(next);
    },
    [activeIndex]
  );
  useEffect(() => {
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onKey]);

  /** responsive sizing */
  const vw = useViewportWidth();

  // Card width grows with viewport but stays reasonable.
  const CARD_W = clamp(320, vw * 0.28, 560);          // px
  // Horizontal gap between center and side cards.
  const GAP = clamp(16, vw * 0.02, 48);               // px
  // Side cards are a bit smaller.
  const SIDE_SCALE = 0.82;
  const CENTER_SCALE = 1.0;

  // Distance from center for side cards = half center width + gap + half side width
  const sideOffset = (CARD_W * CENTER_SCALE) / 2 + GAP + (CARD_W * SIDE_SCALE) / 2;

  return (
    <section className="relative w-full bg-black">
      {/* full-width container; padding only, no max width */}
      <div className="w-full px-4 md:px-8 py-12 md:py-16">
        {/* Intro */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-white text-[28px] md:text-[40px] font-semibold tracking-tight">
            Unsere Leistungen – klar & übersichtlich
          </h2>
          <p className="mt-3 text-white/70 text-[15px] md:text-[17px]">
            Drei Wege, die wirklich weiterbringen.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-2 md:gap-3 mb-10">
          {CARDS.map((c) => {
            const isActive = c.id === active;
            return (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={`h-10 rounded-full px-4 md:px-5 text-sm md:text-base transition ${
                  isActive
                    ? "bg-white text-black"
                    : "bg-white/5 text-white/90 hover:bg-white/10"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        {/* Full-width stage */}
        <div className="relative w-full h-[560px] md:h-[620px] flex items-center justify-center">
          {CARDS.map((c, i) => {
            // Position relative to active index (-1, 0, +1) wrapping around 3 items
            let pos = i - activeIndex;
            if (pos > 1) pos -= 3;
            if (pos < -1) pos += 3;

            const isCenter = pos === 0;
            const x = isCenter ? 0 : pos < 0 ? -sideOffset : sideOffset;
            const scale = isCenter ? CENTER_SCALE : SIDE_SCALE;
            const zIndex = isCenter ? 30 : 20 - Math.abs(pos);

            return (
              <motion.div
                key={c.id}
                initial={false}
                animate={{ x, scale, opacity: isCenter ? 1 : 0.82, filter: isCenter ? "none" : "grayscale(0.05)" }}
                transition={{ type: "spring", stiffness: 260, damping: 25 }}
                className="absolute top-0 left-1/2 -translate-x-1/2 cursor-pointer"
                style={{ zIndex: zIndex, width: CARD_W }}
                onClick={() => setActive(c.id)}
              >
                <article
                  className={`overflow-hidden rounded-[22px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.03))] shadow-[0_30px_100px_-40px_rgba(255,255,255,.22)] transition-all`}
                  style={{ clipPath: "inset(0 round 22px)" }}
                >
                  {/* media */}
                  <div className="relative h-[220px] md:h-[260px] lg:h-[280px]">
                    <Image
                      unoptimized
                      fill
                      src={c.image}
                      alt=""
                      sizes="100vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_60%,transparent,rgba(0,0,0,.35))]" />
                  </div>

                  {/* content */}
                  <div className="p-6 md:p-7">
                    <div className="text-[11px] tracking-[0.18em] uppercase text-white/70">
                      {c.kicker}
                    </div>
                    <h3 className="mt-2 text-white text-[22px] md:text-[24px] font-semibold leading-[1.15]">
                      {c.title}
                    </h3>
                    <p className="mt-3 text-white/70 text-[14px] md:text-[15px] leading-relaxed">
                      {c.body}
                    </p>
                    <Link
                      href={c.href}
                      className="inline-flex items-center gap-2 mt-5 text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-full px-4 py-2 text-sm focus:outline-none"
                    >
                      Mehr erfahren
                      <ArrowUpRight size={16} className="opacity-80" />
                    </Link>
                  </div>
                </article>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
