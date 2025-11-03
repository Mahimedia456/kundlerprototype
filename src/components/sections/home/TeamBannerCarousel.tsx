"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

type TeamMember = {
  image: string;
  name: string;
  role: string;
};

const team: TeamMember[] = [
  {
    image:
      "https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=1200&auto=format&fit=crop",
    name: "David Patrick Kundler",
    role: "Versicherungskaufmann, Vertriebsökonom",
  },
  {
    image:
      "https://images.unsplash.com/photo-1603415526960-f7e0328f8b14?q=80&w=1200&auto=format&fit=crop",
    name: "Geneviève Müller",
    role: "Kundenberaterin, Versicherungsspezialistin",
  },
  {
    image:
      "https://images.unsplash.com/photo-1614289371518-84de02c71f8a?q=80&w=1200&auto=format&fit=crop",
    name: "Lukas Schneider",
    role: "Finanzberater, Risikoanalyst",
  },
  {
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1200&auto=format&fit=crop",
    name: "Sophie Weber",
    role: "Teamleitung Kundenservice",
  },
];

export default function TeamBannerCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((prev) => (prev + 1) % team.length),
      6000
    );
    return () => clearInterval(timer);
  }, []);

  const current = team[index];

  return (
    <section className="relative w-full h-[650px] md:h-[720px] bg-black overflow-hidden flex items-center justify-center text-center">
      {/* --- Background: prominent animated name (stroke + fill + gloss) --- */}
      <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none">
        <AnimatePresence mode="wait">
          {/* Stroke layer (high contrast, transparent fill) */}
          <motion.h2
            key={`stroke-${current.name}`}
            initial={{ opacity: 0, x: 120 }}
            animate={{ opacity: 0.75, x: 0 }}
            exit={{ opacity: 0, x: -120 }}
            transition={{ duration: 1.0, ease: "easeOut" }}
            className="absolute z-0 text-[16vw] md:text-[10vw] font-extrabold uppercase tracking-tight whitespace-nowrap"
            style={{
              color: "transparent",
              WebkitTextStroke: "2px rgba(255,255,255,0.42)",
              textShadow:
                "0 6px 18px rgba(0,0,0,0.45), 0 2px 4px rgba(0,0,0,0.35)",
              lineHeight: 1,
            }}
          >
            {current.name}
          </motion.h2>

          {/* Soft fill layer (subtle white with radial fade) */}
          <motion.h2
            key={`fill-${current.name}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.22, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 1.0, ease: "easeOut", delay: 0.05 }}
            className="absolute z-0 text-[16vw] md:text-[10vw] font-extrabold uppercase tracking-tight whitespace-nowrap"
            style={{
              color: "white",
              lineHeight: 1,
              maskImage:
                "radial-gradient(60% 60% at 50% 50%, rgba(255,255,255,1) 40%, rgba(255,255,255,0.2) 75%, rgba(255,255,255,0) 100%)",
              WebkitMaskImage:
                "radial-gradient(60% 60% at 50% 50%, rgba(255,255,255,1) 40%, rgba(255,255,255,0.2) 75%, rgba(255,255,255,0) 100%)",
            }}
          >
            {current.name}
          </motion.h2>

          {/* Gloss sweep (animated light pass) */}
          <motion.div
            key={`gloss-${current.name}`}
            initial={{ x: "-120%" }}
            animate={{ x: "120%" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.4, ease: "easeInOut", delay: 0.15 }}
            className="absolute top-0 bottom-0 w-[25%] bg-gradient-to-r from-transparent via-white/12 to-transparent blur-[10px]"
          />
        </AnimatePresence>

        {/* Parallax drift of the name group (slow, subtle) */}
        <motion.div
          aria-hidden
          className="absolute inset-0"
          animate={{ x: [0, 8, 0], y: [0, -6, 0] }}
          transition={{ duration: 16, ease: "easeInOut", repeat: Infinity }}
        />
      </div>

      {/* --- Foreground member image --- */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.image}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1.0, ease: "easeOut" }}
            className="relative w-[260px] h-[320px] md:w-[300px] md:h-[380px] rounded-xl overflow-hidden shadow-[0_25px_80px_-10px_rgba(0,196,244,0.35)] ring-1 ring-white/10"
          >
            <Image
              src={current.image}
              alt={current.name}
              fill
              className="object-cover"
              unoptimized
            />
          </motion.div>
        </AnimatePresence>

        {/* --- Text --- */}
        <motion.div
          key={current.role}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.05 }}
          className="mt-8 text-white"
        >
          <h3 className="text-[22px] md:text-[26px] font-semibold">
            {current.name}
          </h3>
          <p className="text-[15px] md:text-[17px] text-white/75 mt-1">
            {current.role}
          </p>
        </motion.div>
      </div>

      {/* --- Navigation --- */}
      <div className="absolute top-6 right-6 flex gap-3 z-20">
        <button
          onClick={() =>
            setIndex((prev) => (prev - 1 + team.length) % team.length)
          }
          className="px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm transition"
        >
          ← Zurück
        </button>
        <button
          onClick={() => setIndex((prev) => (prev + 1) % team.length)}
          className="px-3 py-2 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-sm transition"
        >
          → Weiter
        </button>
      </div>

      {/* --- Section Kicker --- */}
      <div className="absolute top-6 left-6 text-left">
        <p className="text-white uppercase tracking-[0.2em] text-xs">
          Treffen Sie unsere Fachleute
        </p>
      </div>

      {/* Subtle bottom vignette so buttons/text stay readable */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/35 to-transparent" />
    </section>
  );
}
