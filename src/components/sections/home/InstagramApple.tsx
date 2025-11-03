"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const posts = [
  {
    image:
      "https://kundler.com/wp-content/uploads/2025/05/allianz-kundler-hertha-bsc-sponsoring-trikot-uebergabe-berlin-240x300.webp",
    alt: "Hertha BSC Trikot Übergabe Berlin",
  },
  {
    image:
      "https://kundler.com/wp-content/uploads/2025/05/allianz-kundler-emmys-berlin-schlosshotel-grunewald-veranstaltung-576x1024.webp",
    alt: "Emmys Berlin Schloss Hotel Veranstaltung",
  },
  {
    image:
      "https://kundler.com/wp-content/uploads/2025/05/allianz-kundler-polo-high-goal-meisterschaft-2024-deutscher-meister-576x1024.webp",
    alt: "Polo High Goal Meisterschaft 2024",
  },
  {
    image:
      "https://kundler.com/wp-content/uploads/2025/05/allianz-kundler-tierkrankenversicherung-yasemin-dilara-welpen-hundegesundheit-577x1024.webp",
    alt: "Tierkrankenversicherung Welpen und Hunde",
  },
];

export default function InstagramApple() {
  return (
    <section className="relative w-full bg-white">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10 py-14 md:py-20">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
          <h2 className="text-[26px] md:text-[36px] font-semibold tracking-tight text-[#111]">
            Folgen Sie uns auf Instagram
          </h2>

          <Link
            href="https://www.instagram.com/davidpatrickkundler/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-3 text-[15px] font-medium text-[#111] transition hover:border-[#111] hover:bg-[#111] hover:text-white"
          >
            Zum Profil
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Grid of posts */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
          {posts.map((p, i) => (
            <div
              key={i}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl shadow-[0_14px_60px_-20px_rgba(0,0,0,0.25)] ring-1 ring-black/5 bg-neutral-100"
            >
              <Image
                src={p.image}
                alt={p.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                sizes="(min-width: 768px) 25vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />
              <div className="absolute inset-0 flex items-end justify-between p-4 text-white opacity-0 group-hover:opacity-100 transition duration-500">
                <p className="text-[13px] font-medium tracking-wide">
                  @davidpatrickkundler
                </p>
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
