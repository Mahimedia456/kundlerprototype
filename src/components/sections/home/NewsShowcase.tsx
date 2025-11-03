"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Post = {
  title: string;
  href: string;
  date?: string;
  image: string;
};

const POSTS: Post[] = [
  {
    title: "Berlin Tennis Open 2025: Tenniselite in der Hauptstadt",
    href: "https://kundler.com/world-of-kundler/events/berlin-tennis-open-2025/",
    date: "01. Juni 2025",
    image:
      "https://kundler.com/wp-content/uploads/2025/07/berlin-tennis-open-teaser-event-aufschlag.webp",
  },
  {
    title: "Allianz Kundler German Juniors 2019",
    href: "https://kundler.com/world-of-kundler/events/allianz-kundler-german-juniors-2019/",
    date: "01. Juli 2019",
    image:
      "https://kundler.com/wp-content/uploads/2025/07/vbki-ball-teaser-event.webp", // sample
  },
  {
    title: "AEDT Sommerfest Alice Rooftop 2024",
    href: "https://kundler.com/world-of-kundler/events/aedt-sommerfest-2025/",
    date: "20. Aug 2024",
    image:
      "https://kundler.com/wp-content/uploads/2025/08/am-ende-des-tages-feuerwerk-tempelhofer-hafen-berlin-2025.webp",
  },
];

export default function NewsShowcase() {
  return (
    <section className="relative w-full bg-white">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10 py-14 md:py-18">
        {/* Intro copy (subdued, Apple-ish) */}
        <p className="mx-auto max-w-[900px] text-center text-[14px] md:text-[15px] leading-relaxed text-neutral-500">
          Ganz gleich, ob Krankenversicherung, Haftpflichtversicherung, Hausratversicherung,
          Risikolebensversicherung oder Rechtsschutz – wir schaffen Sicherheit für Menschen
          und Unternehmen. Hier finden Sie aktuelle Nachrichten, Insights und Event-Rückblicke.
        </p>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Lead card (left) */}
          <aside className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#6b02d2] to-[#4a00b5] text-white p-8 md:p-10 lg:col-span-1 flex flex-col justify-between shadow-[0_30px_80px_-40px_rgba(75,0,180,0.35)]">
            <div>
              <div className="uppercase tracking-[0.22em] text-[11px] text-white/70">
                Allianz Kundler Blog
              </div>
              <h2 className="mt-3 text-[28px] md:text-[34px] font-semibold leading-[1.08] tracking-tight">
                News zu Versicherungen,
                <br />
                Wissenswertes und Events in Berlin
              </h2>
            </div>

            <div className="mt-8">
              <Link
                href="/blog"
                className="group inline-flex items-center gap-2 rounded-full bg-white/95 text-[#3d006d] px-5 py-3 text-[14px] font-medium hover:bg-white transition"
                aria-label="Alle Nachrichten ansehen"
              >
                Alle Nachrichten
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* Soft decorative glow */}
            <div className="pointer-events-none absolute -right-16 -bottom-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
          </aside>

          {/* Right column: 3 story cards in a 2x2+1 layout (auto flow) */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
            {POSTS.map((p, i) => (
              <ArticleCard key={i} post={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ArticleCard({ post }: { post: Post }) {
  return (
    <Link
      href={post.href}
      className="group relative overflow-hidden rounded-2xl bg-black text-white shadow-[0_25px_80px_-40px_rgba(0,0,0,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
    >
      {/* Media */}
      <div className="relative aspect-[4/3]">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(min-width:1024px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          priority={false}
        />
        {/* Overlays for legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 p-4 md:p-5 flex flex-col justify-end">
        {post.date && (
          <div className="mb-2 text-[11px] uppercase tracking-[0.18em] text-white/70">
            {post.date}
          </div>
        )}
        <h3 className="text-[17px] md:text-[18px] font-semibold leading-snug">
          {post.title}
        </h3>

        {/* Arrow badge top-right (Apple vibe) */}
        <div className="absolute right-3 top-3 grid place-items-center h-8 w-8 rounded-full bg-white/80 text-black transition group-hover:bg-white">
          <ArrowUpRight className="h-4 w-4" />
        </div>
      </div>
    </Link>
  );
}
