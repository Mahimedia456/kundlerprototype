"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";

type Location = {
  name: string;
  city: string;
  address: string;
  hours: string[];
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  image: string;
  mapsHref: string;
};

const LOCATIONS: Location[] = [
  {
    name: "Unser Standort in Berlin",
    city: "Berlin",
    address: "Kurfürstendamm 136, 10711 Berlin",
    hours: ["Mo. – Fr.: 09:00 bis 19:00 Uhr", "Sa. & So.: geschlossen"],
    phone: "+49 (0)30 3101883",
    phoneHref: "tel:+49303101883",
    email: "kundler.berlin@allianz.de",
    emailHref: "mailto:kundler.berlin@allianz.de",
    image:
      "https://kundler.com/wp-content/uploads/2025/09/allianz-kundler-standorte-berlin-kurfuerstendamm-charlottenburg-gebaeude-agentur-geo.webp",
    mapsHref:
      "https://maps.google.com/?q=Kurfürstendamm+136,+10711+Berlin",
  },
  {
    name: "Unser Standort in Lübeck",
    city: "Lübeck",
    address: "Grosse Burgstrasse 23, 23552 Lübeck",
    hours: ["Mo. – Fr.: 09:00 bis 19:00 Uhr", "Sa. & So.: geschlossen"],
    phone: "+49 (0)451 4797449",
    phoneHref: "tel:+494514797449",
    email: "kundler.luebeck@allianz.de",
    emailHref: "mailto:kundler.luebeck@allianz.de",
    image:
      "https://kundler.com/wp-content/uploads/2025/09/allianz-kundler-standorte-luebeck-gebaeude-agentur-geo.webp",
    mapsHref:
      "https://maps.google.com/?q=Grosse+Burgstrasse+23,+23552+L%C3%BCbeck",
  },
];

export default function LocationsApple() {
  return (
    <section className="relative w-full bg-white">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10 py-16 md:py-20">
        {/* Eyebrow */}
        <p className="text-center uppercase tracking-[0.25em] text-[11px] text-neutral-500">
          Allianz Kundler
        </p>

        {/* Title */}
        <h2 className="mt-2 text-center text-[28px] md:text-[42px] font-semibold tracking-tight text-[#111]">
          Persönlich für Sie vor Ort
        </h2>

        {/* Subcopy */}
        <p className="mx-auto mt-3 max-w-[840px] text-center text-[15px] md:text-[16px] leading-relaxed text-neutral-600">
          Ob mitten in Berlin am Kurfürstendamm oder in der Lübecker Altstadt: An beiden
          Standorten erwartet Sie persönliche Beratung, individuelle Lösungen und ein Team,
          das sich Zeit für Ihre Wünsche nimmt.
        </p>

        {/* Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {LOCATIONS.map((loc) => (
            <LocationCard key={loc.city} loc={loc} />
          ))}
        </div>
      </div>
    </section>
  );
}

function LocationCard({ loc }: { loc: Location }) {
  return (
    <div className="group rounded-2xl overflow-hidden bg-neutral-50 ring-1 ring-black/5 shadow-[0_20px_60px_-40px_rgba(0,0,0,0.3)]">
      {/* Media */}
      <div className="relative aspect-[16/9]">
        <Image
          src={loc.image}
          alt={loc.name}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          priority={false}
        />
        {/* Top subtle overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
        {/* Ribbon / label */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center justify-between gap-3 rounded-xl backdrop-blur bg-white/80 px-4 py-3 ring-1 ring-black/10">
            <div>
              <div className="text-[12px] uppercase tracking-[0.16em] text-neutral-600">
                {loc.name}
              </div>
              <div className="text-[12px] text-neutral-500">{loc.address}</div>
            </div>
            <Link
              href={loc.mapsHref}
              target="_blank"
              aria-label={`Karte öffnen: ${loc.city}`}
              className="grid h-8 w-8 place-items-center rounded-full bg-black text-white transition hover:bg-black/90"
            >
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-6 md:p-7">
        {/* Öffnungszeiten */}
        <div>
          <div className="text-[12px] uppercase tracking-[0.16em] text-neutral-500">
            Öffnungszeiten
          </div>
          <ul className="mt-2 space-y-1 text-[14px] text-neutral-800">
            {loc.hours.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        </div>

        {/* Kontakt */}
        <div>
          <div className="text-[12px] uppercase tracking-[0.16em] text-neutral-500">
            Kontakt
          </div>

          <div className="mt-2 space-y-2 text-[14px]">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-neutral-500" />
              <a
                href={loc.phoneHref}
                className="text-[#ff6a00] hover:underline underline-offset-2"
              >
                {loc.phone}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-neutral-500" />
              <a
                href={loc.emailHref}
                className="text-neutral-800 hover:underline underline-offset-2"
              >
                {loc.email}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-neutral-500" />
              <a
                href={loc.mapsHref}
                target="_blank"
                className="text-neutral-800 hover:underline underline-offset-2"
              >
                Route anzeigen
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
