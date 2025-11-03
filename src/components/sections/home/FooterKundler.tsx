"use client";

import Image from "next/image";
import Link from "next/link";

const columns: Array<{ title: string; links: Array<{ label: string; href: string }> }> = [
  {
    title: "Allianz Kundler",
    links: [
      { label: "Kontakt", href: "/kontakt" },
      { label: "Impressum", href: "/impressum" },
      { label: "Datenschutz", href: "/datenschutz" },
      { label: "Barrierefreiheit", href: "/barrierefreiheit" },
    ],
  },
  {
    title: "Produkte",
    links: [
      { label: "Privatversicherung", href: "/privatversicherung" },
      { label: "Gewerbeversicherung", href: "/gewerbeversicherung" },
      { label: "Baufinanzierung", href: "/baufinanzierung" },
    ],
  },
  {
    title: "Service",
    links: [
      { label: "Adresse ändern", href: "/service/adresse-aendern" },
      { label: "Schaden melden", href: "/service/schaden-melden" },
      { label: "Termin vereinbaren", href: "/service/termin" },
      { label: "eVB-Nummer", href: "/service/evb" },
    ],
  },
  {
    title: "Standorte",
    links: [
      { label: "Berlin – Kurfürstendamm 136", href: "/standorte/berlin" },
      { label: "Lübeck – Große Burgstraße 23", href: "/standorte/luebeck" },
    ],
  },
];

export default function FooterKundler() {
  return (
    <footer className="bg-black text-neutral-300">
      <div className="mx-auto max-w-[1200px] px-6 py-12">
        {/* Top row: logo + short blurb */}
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <Link href="/" className="inline-flex items-center gap-3">
            <Image
              src="https://kundler.com/wp-content/uploads/2024/12/logo.svg"
              alt="Allianz Kundler"
              width={140}
              height={28}
              priority
              className="h-[28px] w-auto"
            />
          </Link>

          <p className="max-w-[650px] text-sm text-neutral-400">
            Allianz Versicherung Berlin & Lübeck – persönliche Beratung, klare Lösungen,
            zuverlässiger Service. Gemeinsam finden wir die beste Option für Privat, Gewerbe
            und Finanzierung.
          </p>
        </div>

        {/* Links grid */}
        <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-neutral-400">
                {col.title}
              </h3>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-neutral-300 hover:text-white hover:underline"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="my-8 h-px w-full bg-neutral-800" />

        {/* Bottom row */}
        <div className="flex flex-col gap-3 text-xs text-neutral-500 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Allianz Kundler. Alle Rechte vorbehalten.</p>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <Link href="/datenschutz" className="hover:text-neutral-300 hover:underline">
              Datenschutz
            </Link>
            <span className="text-neutral-700">|</span>
            <Link href="/impressum" className="hover:text-neutral-300 hover:underline">
              Impressum
            </Link>
            <span className="text-neutral-700">|</span>
            <Link href="/barrierefreiheit" className="hover:text-neutral-300 hover:underline">
              Barrierefreiheit
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
