"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

/** ---------- Tunables (easy styling knobs) ---------- */
const MAX_W = 1180;       // stage max width
const STAGE_H = 620;      // max stage height (clamps on small screens)
const SIDE_X = 360;       // horizontal offset of side cards
const CENTER_SCALE = 1.0; // scale for active center card
const SIDE_SCALE = 0.86;  // scale for side cards

/** ---------- Content (3 tabs/cards) ---------- */
const CARDS = [
  {
    id: "privat",
    label: "Privatversicherung",
    kicker: "PRIVATVERSICHERUNG",
    title: "Sicher durch den Alltag gehen.",
    body:
      "Individuelle Absicherung für Recht, Wohnen, Mobilität und Gesundheit. Transparent, flexibel und jederzeit erweiterbar.",
    cta: { label: "Mehr erfahren", href: "/privatversicherung" },
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "gewerbe",
    label: "Gewerbeversicherung",
    kicker: "GEWERBEVERSICHERUNG",
    title: "Schutz für das, was Ihr Unternehmen stark macht.",
    body:
      "Vom Haftpflicht- bis zum Cyber-Schutz: modulare, mitwachsende Lösungen für Ihren Betrieb.",
    cta: { label: "Mehr erfahren", href: "/gewerbeversicherung" },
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
    cta: { label: "Mehr erfahren", href: "/baufinanzierung" },
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600&auto=format&fit=crop",
  },
] as const;

type CardId = (typeof CARDS)[number]["id"];

/** compute -1/0/+1 position for each card relative to active */
function posAround(activeIndex: number, index: number, n = 3) {
  let d = index - activeIndex;
  if (d > n / 2) d -= n;
  if (d < -n / 2) d += n;
  return Math.max(-1, Math.min(1, d)); // clamp to neighbors
}

export default function ModernizationTabsStage() {
  const [active, setActive] = useState<CardId>("privat");
  const activeIndex = useMemo(
    () => CARDS.findIndex(c => c.id === active),
    [active]
  );

  /** keyboard left/right to switch */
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

  return (
    <section className="relative w-full bg-black">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-16">
        {/* Tabs (pills) */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
          {CARDS.map((c) => {
            const isActive = c.id === active;
            return (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={`h-10 rounded-full px-4 md:px-5 text-sm md:text-base transition
                  ${isActive ? "bg-white text-black" : "bg-white/5 text-white/90 hover:bg-white/10"}`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        {/* Stage */}
        <div className="relative mt-8 md:mt-12">
          <div
            className="relative mx-auto"
            style={{
              height: `min(75svh, ${STAGE_H}px)`,
              width: "100%",
              maxWidth: MAX_W,
            }}
          >
            <AnimatePresence initial={false}>
              {CARDS.map((c, i) => {
                const p = posAround(activeIndex, i); // -1 / 0 / +1
                const isCenter = p === 0;
                const x = isCenter ? 0 : p < 0 ? -SIDE_X : SIDE_X;
                const scale = isCenter ? CENTER_SCALE : SIDE_SCALE;
                const z = isCenter ? 30 : 20 - Math.abs(p);

                return (
                  <motion.article
                    key={c.id}
                    className="absolute top-0 left-1/2 will-change-transform"
                    style={{
                      width: "100%",
                      maxWidth: MAX_W,
                      translateX: "-50%",
                      zIndex: z,
                    }}
                    animate={{ x, scale, opacity: 1, filter: isCenter ? "none" : "grayscale(0.05)" }}
                    transition={{ type: "spring", stiffness: 260, damping: 28 }}
                    onClick={() => !isCenter && setActive(c.id)}
                  >
                    {isCenter ? (
                      <CenterCard card={c} />
                    ) : (
                      <SideCard card={c} />
                    )}
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/** ----------------- Card Variants ----------------- */

function CenterCard({ card }: { card: (typeof CARDS)[number] }) {
  return (
    <div
      className="overflow-hidden rounded-[22px] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.03))] shadow-[0_40px_120px_-40px_rgba(255,255,255,.22)]"
      style={{ clipPath: "inset(0 round 22px)" }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Copy */}
        <div className="p-7 md:p-10 lg:p-14 flex items-center">
          <div className="max-w-[540px]">
            <div className="text-[11px] tracking-[0.18em] uppercase text-white/70">
              {card.kicker}
            </div>
            <h3 className="mt-3 text-white text-[30px] md:text-[36px] lg:text-[42px] font-semibold leading-[1.08]">
              {card.title}
            </h3>
            <p className="mt-4 md:mt-5 text-white/70 text-[15px] md:text-[17px] leading-relaxed">
              {card.body}
            </p>
            <Link
              href={card.cta.href}
              className="inline-flex items-center gap-2 mt-6 md:mt-8 text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-full px-4 py-2 text-sm md:text-base"
            >
              {card.cta.label}
              <ArrowUpRight size={16} className="opacity-80" />
            </Link>
          </div>
        </div>

        {/* Media */}
        <div className="relative h-[280px] md:h-[460px] lg:h-[540px]">
          <Image
            unoptimized
            fill
            src={card.image}
            alt=""
            sizes="(min-width:1024px) 50vw, 100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(120%_90%_at_50%_60%,transparent,rgba(0,0,0,.35))]" />
        </div>
      </div>
    </div>
  );
}

function SideCard({ card }: { card: (typeof CARDS)[number] }) {
  return (
    <div
      className="relative overflow-hidden rounded-[22px] border border-white/10 bg-white/5 text-left w-full hover:border-white/20 transition"
      style={{ clipPath: "inset(0 round 22px)" }}
    >
      <div className="relative h-[420px]">
        <Image unoptimized fill src={card.image} alt="" sizes="50vw" className="object-cover" />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute left-0 right-0 bottom-0 p-6">
          <div className="text-[10px] tracking-[0.18em] uppercase text-white/70">
            {card.kicker}
          </div>
          <div className="mt-1 text-white text-[20px] font-medium line-clamp-2">
            {card.title}
          </div>
        </div>
      </div>
    </div>
  );
}
