"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play, ChevronRight } from "lucide-react";

type Slide = {
  image: string;
  title: string;
  description: string;
  buttons: Array<{
    label: string;
    href: string;
    variant: "solid" | "ghost";
  }>;
};

const SLIDES: Slide[] = [
  {
    image:
      "https://kundler.com/wp-content/uploads/2025/07/vbki-ball-teaser-event.webp",
    title: "VBKI BALL 2025: Berlins glanzvoller Auftakt",
    description:
      "Wirtschaft, Politik und Gesellschaft feiern Berlins traditionsreichsten Ball – stilvoll, festlich, mit Musik, Tanz und Begegnungen, die verbinden.",
    buttons: [
      {
        label: "Video anzeigen",
        href: "https://www.instagram.com/davidpatrickkundler/reel/DGsO_pnOqv0/",
        variant: "solid",
      },
      {
        label: "Zum Artikel",
        href: "https://kundler.com/world-of-kundler/events/vbki-sommerfest-2025/",
        variant: "ghost",
      },
    ],
  },
  {
    image:
      "https://kundler.com/wp-content/uploads/2025/08/am-ende-des-tages-feuerwerk-tempelhofer-hafen-berlin-2025.webp",
    title: "AEDT Sommerfest 2025: Hafenmagie am Pier 13",
    description:
      "Glamour, Sommerfeeling und eine spektakuläre Feuershow: Stars, Freunde und Macher trafen sich zu einem Abend voller Magie.",
    buttons: [
      {
        label: "Video anzeigen",
        href: "https://www.instagram.com/reel/DMs86cNtHEM/?utm_source=ig_web_button_share_sheet",
        variant: "solid",
      },
      {
        label: "Zum Artikel",
        href: "https://kundler.com/world-of-kundler/events/aedt-sommerfest-2025/",
        variant: "ghost",
      },
    ],
  },
  {
    image:
      "https://kundler.com/wp-content/uploads/2025/09/ford-rolls-royce-oldtimer-adac-landpartie-classic.webp",
    title: "ADAC Landpartie Classic 2025: Historische Motoren on Tour",
    description:
      "Über 100 Oldtimer, traumhafte Kulissen und charmante Herausforderungen: Fahrspaß, Stil und Gemeinschaft auf vier Rädern.",
    buttons: [
      {
        label: "Zum Artikel",
        href: "https://kundler.com/world-of-kundler/events/adac-landpartie-classic-2025/",
        variant: "ghost",
      },
    ],
  },
  {
    image:
      "https://kundler.com/wp-content/uploads/2025/07/ein-herz-fuer-kinder-teaser-event.webp",
    title: "Ein Herz für Kinder 2025: Gemeinsam stark",
    description:
      "Ein Abend voller Engagement, Begegnungen und echter Hilfe – mit prominenten Gästen und bewegenden Geschichten.",
    buttons: [
      {
        label: "Video anzeigen",
        href: "https://www.instagram.com/davidpatrickkundler/reel/DLxsIyQNUfO/",
        variant: "solid",
      },
      {
        label: "Zum Artikel",
        href: "https://kundler.com/world-of-kundler/events/ein-herz-fuer-kinder-sommerfest-2025/",
        variant: "ghost",
      },
    ],
  },
];

const AUTOPLAY_MS = 6000;

export default function EventsHeroCarousel() {
  const [index, setIndex] = useState(0);
  const timer = useRef<NodeJS.Timeout | null>(null);
  const hovering = useRef(false);

  // autoplay
  useEffect(() => {
    if (hovering.current) return;
    timer.current = setTimeout(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, AUTOPLAY_MS);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [index]);

  const goto = (i: number) => setIndex((i + SLIDES.length) % SLIDES.length);
  const next = () => goto(index + 1);
  const prev = () => goto(index - 1);

  // pause on hover
  const onEnter = () => {
    hovering.current = true;
    if (timer.current) clearTimeout(timer.current);
  };
  const onLeave = () => {
    hovering.current = false;
    setIndex((i) => i); // retrigger effect
  };

  // touch / swipe
  const startX = useRef(0);
  const onTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
    onEnter();
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - startX.current;
    if (Math.abs(dx) > 40) {
      dx < 0 ? next() : prev();
    }
    onLeave();
  };

  // keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section
      className="relative w-full bg-black text-white select-none"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      aria-roledescription="carousel"
      aria-label="Events"
    >
      <div className="relative h-[68vh] min-h-[480px] max-h-[860px] overflow-hidden">
        {/* Slides */}
        {SLIDES.map((s, i) => {
          const active = i === index;
          return (
            <div
              key={i}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                active ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
              aria-hidden={!active}
            >
              <Image
                src={s.image}
                alt={s.title}
                fill
                priority={i === 0}
                className="object-cover"
                sizes="100vw"
              />
              {/* Overlays – Apple-like legibility */}
              <div className="absolute inset-0 bg-[linear-gradient(270deg,rgba(0,0,0,0)_0%,rgba(0,0,0,.80)_100%)]" />
              <div className="absolute inset-0 bg-black/30" />

              {/* Content */}
              <div className="relative h-full">
                <div className="mx-auto max-w-[1200px] h-full px-6 sm:px-8 flex items-center">
                  <div className="w-full md:w-[66%] lg:w-[58%]">
                    <h2 className="text-[28px] sm:text-[34px] md:text-[42px] lg:text-[48px] font-semibold leading-[1.08] tracking-tight">
                      {s.title}
                    </h2>
                    <p className="mt-3 text-white/85 text-[16px] sm:text-[17px] md:text-[18px] max-w-[900px]">
                      {s.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                      {s.buttons.map((b, k) =>
                        b.variant === "solid" ? (
                          <a
                            key={k}
                            href={b.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-[#ff6a00] px-5 py-2.5 text-[15px] font-medium text-white hover:bg-[#ff7e24] transition-colors"
                          >
                            <Play className="h-4 w-4" />
                            {b.label}
                          </a>
                        ) : (
                          <a
                            key={k}
                            href={b.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-white/60 px-5 py-2.5 text-[15px] font-medium text-white/95 hover:bg-white/10 transition-colors"
                          >
                            {b.label}
                            <ChevronRight className="h-4 w-4" />
                          </a>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Prev / Next Arrows */}
        <button
          aria-label="Previous slide"
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20 backdrop-blur text-white"
        >
          ‹
        </button>
        <button
          aria-label="Next slide"
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20 backdrop-blur text-white"
        >
          ›
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
          <ul className="flex items-center gap-2">
            {SLIDES.map((_, i) => (
              <li key={i}>
                <button
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => goto(i)}
                  className={`h-2.5 w-2.5 rounded-full transition-all ${
                    i === index ? "bg-white w-6" : "bg-white/50 hover:bg-white/80"
                  }`}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
