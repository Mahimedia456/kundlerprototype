"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

type Icon = {
  src: string;
  alt: string;
  href: string;
  delay?: number;
  duration?: number;
};

const ICONS: Icon[] = [
  {
    src: "https://kundler.com/wp-content/uploads/2025/05/allianz-kundler-wok-maifeld-polo-cup-berlin-polo-spieler-pferd-events-643x1024.webp",
    alt: "Polo – Maifeld Polo Cup Berlin",
    href: "/world-of-kundler/events",
    delay: 0.0,
    duration: 4.6,
  },
  {
    src: "https://kundler.com/wp-content/uploads/2025/05/allianz-kundler-wok-hertha-bsc-trikot-nummer-24-768x768.webp",
    alt: "Hertha BSC – Trikot 24",
    href: "/engagement/hertha-bsc",
    delay: 0.2,
    duration: 4.2,
  },
  {
    src: "https://kundler.com/wp-content/uploads/2025/05/allianz-kundler-wok-tus-makkabi-berlin-basketball-320x1024.webp",
    alt: "TuS Makkabi – Basketball",
    href: "/engagement/makkabi",
    delay: 0.35,
    duration: 4.8,
  },
  {
    src: "https://kundler.com/wp-content/uploads/2025/05/allianz-kundler-wok-tus-makkabi-berlin-fussball-726x1024.webp",
    alt: "TuS Makkabi – Fußball",
    href: "/engagement/makkabi",
    delay: 0.1,
    duration: 4.4,
  },
  {
    src: "https://kundler.com/wp-content/uploads/2025/05/allianz-kundler-wok-berliner-goldelse-siegessaeule-573x1024.webp",
    alt: "Siegessäule – Goldelse",
    href: "/world-of-kundler",
    delay: 0.25,
    duration: 5.2,
  },
  {
    src: "https://kundler.com/wp-content/uploads/2025/05/allianz-kundler-wok-blauer-jaguar-e-type-classic-car-768x380.webp",
    alt: "Jaguar E-Type – Classic Car",
    href: "/world-of-kundler/events",
    delay: 0.15,
    duration: 4.6,
  },
  {
    src: "https://kundler.com/wp-content/uploads/2025/05/allianz-kundler-wok-berliner-hockey-club-damen-575x1024.webp",
    alt: "Berliner Hockey-Club – Damen",
    href: "/engagement/berliner-hockey-club",
    delay: 0.3,
    duration: 4.9,
  },
  {
    src: "https://kundler.com/wp-content/uploads/2025/05/allianz-kundler-wok-michael-stich-german-juniors-tennis-543x1024.webp",
    alt: "Michael Stich – German Juniors",
    href: "/engagement/german-juniors",
    delay: 0.05,
    duration: 4.3,
  },
  {
    src: "https://kundler.com/wp-content/uploads/2025/05/allianz-kundler-wok-segway-brandenburger-tor-werbung-608x1024.webp",
    alt: "Segway – Brandenburger Tor",
    href: "/partner",
    delay: 0.4,
    duration: 5.0,
  },
];

function splitIntoRows<T>(arr: T[], row1Count: number): [T[], T[]] {
  return [arr.slice(0, row1Count), arr.slice(row1Count)];
}

export default function WorldOfKundler() {
  const [row1, row2] = splitIntoRows(ICONS, 5);

  const Tile = ({ icon, k }: { icon: Icon; k: string }) => (
    <motion.a
      key={k}
      href={icon.href}
      aria-label={icon.alt}
      initial={{ y: 0 }}                          // no opacity animation
      animate={{ y: [0, -6, 0] }}                // gentle float only
      transition={{
        duration: icon.duration ?? 4.6,
        repeat: Infinity,
        repeatType: "loop",
        ease: "easeInOut",
        delay: icon.delay ?? 0,
      }}
      className="block"
      style={{ willChange: "transform" }}         // smoother motion
    >
      <div className="w-20 h-20 rounded-xl bg-white/5 ring-1 ring-white/10 backdrop-blur-sm grid place-items-center hover:scale-105 transition-transform">
        <Image
          src={icon.src}
          alt={icon.alt}
          width={80}
          height={80}
          unoptimized
          className="object-contain"
        />
      </div>
    </motion.a>
  );

  return (
    <section className="relative w-full bg-black text-white">
      {/* Icons */}
      <div className="mx-auto max-w-[1200px] px-6 pt-12">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-6">
          {row1.map((icon, idx) => (
            <Tile key={`r1-${idx}`} icon={icon} k={`r1-${idx}`} />
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-6">
          {row2.map((icon, idx) => (
            <Tile
              key={`r2-${idx}`}
              icon={{ ...icon, delay: (icon.delay ?? 0) + 0.2, duration: (icon.duration ?? 4.6) + 0.4 }}
              k={`r2-${idx}`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-[900px] px-6 pb-16 md:pb-20 pt-10 text-center">
        <h2 className="text-[28px] md:text-[40px] font-semibold tracking-tight">
          WORLD OF KUNDLER
        </h2>
        <p className="mt-3 text-white/80 text-[16px] leading-relaxed">
          Erleben, Vernetzen, Begeistern – einzigartige Events, starke
          Partnerschaften und inspirierendes Engagement.
        </p>
        <p className="mt-2 text-white/60 text-[14px] leading-relaxed max-w-[720px] mx-auto">
          Tauchen Sie ein in die World of Kundler – eine Welt voller inspirierender
          Erlebnisse, innovativer Partnerschaften und nachhaltigem Engagement.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Link
            href="/world-of-kundler/events"
            className="bg-white text-black font-medium px-5 py-2 rounded-full hover:bg-white/90 transition"
          >
            Events ↗
          </Link>
          <Link
            href="/engagement"
            className="border border-white/30 text-white font-medium px-5 py-2 rounded-full hover:bg-white/10 transition"
          >
            Engagement ↗
          </Link>
          <Link
            href="/partner"
            className="border border-white/30 text-white font-medium px-5 py-2 rounded-full hover:bg-white/10 transition"
          >
            Partner ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
