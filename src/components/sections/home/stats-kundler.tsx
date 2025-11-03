"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Facebook,
  Instagram,
  Star,
} from "lucide-react";
import { JSX } from "react/jsx-runtime";

/** Simple Google “G” icon (outline) to avoid extra deps */
function GoogleG({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      fill="currentColor"
    >
      <path d="M43.6 20.5H42V20H24v8h11.3C33.6 31.9 29.3 35 24 35c-6.1 0-11-4.9-11-11s4.9-11 11-11c2.8 0 5.4 1.1 7.3 2.9l5.7-5.7C33.7 7.2 29.1 5 24 5 12.4 5 3 14.4 3 26s9.4 21 21 21 21-9.4 21-21c0-1.8-.2-3.1-.4-5.5z" />
    </svg>
  );
}

/* -------------------- Count-up on view -------------------- */
function useCountUp(target: number, duration = 1400) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        const [e] = entries;
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const step = (t: number) => {
            const p = Math.min((t - start) / duration, 1);
            setValue(Math.round(target * p));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [target, duration]);

  return { ref, value };
}

/* -------------------- Data -------------------- */
type Card = {
  id: string;
  label: string;
  number: number;
  suffix?: string;
  href: string;
  bg: string;        // Tailwind background (can be gradient)
  fg: string;        // text color
  Icon: (p: { className?: string }) => JSX.Element;
};

const CARDS: Card[] = [
  {
    id: "facebook",
    label: "Follower bei Facebook",
    number: 5264,
    href: "https://facebook.com",
    bg: "bg-gradient-to-br from-[#1e70ff] to-[#4ea0ff]",
    fg: "text-white",
    Icon: (p) => <Facebook {...p} />,
  },
  {
    id: "instagram",
    label: "Follower bei Instagram",
    number: 11000,
    href: "https://instagram.com",
    bg: "bg-gradient-to-br from-[#7c3aed] to-[#a855f7]",
    fg: "text-white",
    Icon: (p) => <Instagram {...p} />,
  },
  {
    id: "google",
    label: "Google-Bewertungen",
    number: 400,
    suffix: "+",
    href: "https://google.com",
    bg: "bg-gradient-to-br from-[#ff7a00] to-[#ff9a3e]",
    fg: "text-black",
    Icon: (p) => <GoogleG {...p} />,
  },
  {
    id: "awards",
    label: "Auszeichnungen",
    number: 122,
    href: "/awards",
    bg: "bg-[radial-gradient(120%_120%_at_0%_0%,#151515,transparent_60%)] bg-black",
    fg: "text-white",
    Icon: (p) => <Star {...p} />,
  },
];

/* -------------------- Section -------------------- */
export default function StatsKundler() {
  return (
    <section className="relative w-full bg-white dark:bg-black">
      <div className="max-w-[1100px] mx-auto px-6 py-16 md:py-20 text-center">
        <p className="uppercase text-[12px] tracking-[0.25em] text-neutral-500 dark:text-neutral-400">
          Allianz Kundler
        </p>

        <h2 className="mt-2 text-[28px] md:text-[40px] font-semibold tracking-tight text-neutral-900 dark:text-white">
          Die Zufriedenheit unserer Kunden<br className="hidden md:block" />
          ist unser täglicher Ansporn
        </h2>

        <p className="mt-3 max-w-[760px] mx-auto text-[15px] md:text-[16px] leading-relaxed text-neutral-600 dark:text-neutral-300">
          Jeden Tag setzen wir uns mit voller Leidenschaft dafür ein, Ihre Erwartungen
          nicht nur zu erfüllen, sondern zu übertreffen. Ihre positive Resonanz auf unsere
          Arbeit und die wachsende Community geben uns täglich neuen Ansporn.
        </p>

        {/* Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {CARDS.map((card, i) => (
            <StatCard key={card.id} {...card} index={i} />
          ))}
        </div>

        <p className="mt-10 md:mt-12 max-w-[820px] mx-auto text-[14px] md:text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-300">
          Wir freuen uns auch über die vielen Auszeichnungen, die unsere Arbeit anerkennen.
          Als erfolgreichste Allianz Generalvertretung setzen wir alles daran, unseren Kunden
          weiterhin erstklassigen Service zu bieten.
        </p>
      </div>
    </section>
  );
}

/* -------------------- Card -------------------- */
function StatCard({
  label,
  number,
  suffix,
  href,
  bg,
  fg,
  Icon,
  index,
}: Card & { index: number }) {
  const { ref, value } = useCountUp(number, 1200);

  return (
    <motion.div
      initial={{ y: 10, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: 0.06 * index }}
      className={`relative overflow-hidden rounded-2xl p-5 md:p-6 ${bg} ${fg} ring-1 ring-black/5 dark:ring-white/10`}
      style={{ clipPath: "inset(0 round 16px)" }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 grid place-items-center rounded-full bg-white/15 backdrop-blur text-white dark:text-white/90">
            <Icon className="h-5 w-5" />
          </div>
          <span className="text-sm/5 opacity-90">{label}</span>
        </div>

        <Link
          href={href}
          className="shrink-0 inline-flex items-center justify-center h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 transition focus:outline-none focus:ring-2 focus:ring-white/40"
        >
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-3 md:mt-4">
        <span
          ref={ref}
          className="block text-[32px] md:text-[40px] font-semibold tracking-tight"
          aria-live="polite"
        >
          {value.toLocaleString("de-DE")}
          {suffix ?? ""}
        </span>
      </div>
    </motion.div>
  );
}
