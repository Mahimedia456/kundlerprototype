"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";

/** Global header heights */
export const SOCIAL_BAR_H = 32;   // px
export const MAIN_BAR_H  = 86;    // px (slightly taller to feel padded)
export const HEADER_TOTAL = SOCIAL_BAR_H + MAIN_BAR_H; // 118

/** Top-level menu + mega menu definitions */
const TOP_ITEMS = [
  { name: "Home", href: "/" },
  {
    name: "Agentur",
    href: "/agentur",
    mega: true,
    groups: [
      {
        title: "",
        items: [
          { name: "Die Generalvertretung", href: "/agentur/die-generalvertretung" },
          { name: "Über uns", href: "/agentur/ueber-uns" },
          { name: "Team", href: "/agentur/team" },
          { name: "Auszeichnungen", href: "/agentur/auszeichnungen" },
          { name: "Werbekampagne", href: "/agentur/werbekampagne" },
        ],
      },
      {
        title: "KARRIERE",
        items: [
          { name: "Karriere mit Perspektive bei Allianz Kundler", href: "/agentur/karriere/mit-perspektive" },
          { name: "Ausbildung Versicherung & Finanzen (m/w/d)", href: "/agentur/karriere/ausbildung-versicherung-finanzen" },
          { name: "Versicherungsfachmann Innendienst (m/w/d)", href: "/agentur/karriere/versicherungsfachmann-innendienst" },
          { name: "Kreditspezialist Immobilien (m/w/d)", href: "/agentur/karriere/kreditspezialist-immobilien" },
          { name: "Kundenbetreuer Vertrieb (m/w/d)", href: "/agentur/karriere/kundenbetreuer-vertrieb" },
          { name: "Assistenz der Geschäftsführung (m/w/d)", href: "/agentur/karriere/assistenz-geschaeftsfuehrung" },
        ],
      },
    ],
  },
  {
    name: "Privatversicherung",
    href: "/privatversicherung",
    mega: true,
    groups: [
      {
        title: "Recht, Wohnen & Eigentum",
        items: [
          { name: "Rechtsschutzversicherung", href: "/privatversicherung/rechtsschutzversicherung" },
          { name: "Hausratversicherung", href: "/privatversicherung/hausratversicherung" },
          { name: "Wohngebäudeversicherung", href: "/privatversicherung/wohngebaeudeversicherung" },
          { name: "Haftpflichtversicherung", href: "/privatversicherung/haftpflichtversicherung" },
          { name: "Private Mietkautionen", href: "/privatversicherung/private-mietkautionen" },
        ],
      },
      {
        title: "Vorsorge & Vermögen",
        items: [
          { name: "Private Altersvorsorge", href: "/privatversicherung/private-altersvorsorge" },
          { name: "Betriebliche Altersversorgung", href: "/privatversicherung/betriebliche-altersversorgung" },
          { name: "Risikolebensversicherung", href: "/privatversicherung/risikolebensversicherung" },
          { name: "Vermögensverwaltung", href: "/privatversicherung/vermoegensverwaltung" },
          { name: "Best Ager Darlehen", href: "/privatversicherung/best-ager-darlehen" },
          { name: "Allianz Global Investors", href: "/privatversicherung/allianz-global-investors" },
        ],
      },
      {
        title: "Auto & Mobilität",
        items: [
          { name: "KFZ-Versicherung", href: "/privatversicherung/kfz-versicherung" },
          { name: "Mopedversicherung", href: "/privatversicherung/mopedversicherung" },
          { name: "Motorradversicherung", href: "/privatversicherung/motorradversicherung" },
          { name: "Oldtimer Versicherung", href: "/privatversicherung/oldtimer-versicherung" },
          { name: "Wohnmobilversicherung", href: "/privatversicherung/wohnmobilversicherung" },
          { name: "Anhängerversicherung", href: "/privatversicherung/anhaengerversicherung" },
          { name: "Sportwagen Versicherung", href: "/privatversicherung/sportwagen-versicherung" },
        ],
      },
      {
        title: "Existenzschutz",
        items: [
          { name: "Berufsunfähigkeitsversicherung", href: "/privatversicherung/berufsunfaehigkeitsversicherung" },
          { name: "Unfallversicherung", href: "/privatversicherung/unfallversicherung" },
        ],
      },
      {
        title: "Gesundheit",
        items: [
          { name: "Private Pflegeversicherung", href: "/privatversicherung/private-pflegeversicherung" },
          { name: "Private Krankenversicherung", href: "/privatversicherung/private-krankenversicherung" },
          { name: "Krankenzusatzversicherung", href: "/privatversicherung/krankenzusatzversicherung" },
          { name: "Auslandskrankenversicherung", href: "/privatversicherung/auslandskrankenversicherung" },
          { name: "Expat-Krankenversicherung", href: "/privatversicherung/expat-krankenversicherung" },
        ],
      },
      {
        title: "Tiere",
        items: [
          { name: "Hundekrankenversicherung", href: "/privatversicherung/hundekrankenversicherung" },
          { name: "Katzenkrankenversicherung", href: "/privatversicherung/katzenkrankenversicherung" },
          { name: "Pferdekrankenversicherung", href: "/privatversicherung/pferdekrankenversicherung" },
          { name: "Pferdeversicherung", href: "/privatversicherung/pferdeversicherung" },
          { name: "Katzenversicherung", href: "/privatversicherung/katzenversicherung" },
        ],
      },
      {
        title: "Spezial / Premium",
        items: [
          { name: "Kunstversicherung", href: "/privatversicherung/kunstversicherung" },
          { name: "Bootsversicherung", href: "/privatversicherung/bootsversicherung" },
          { name: "Work and travel", href: "/privatversicherung/work-and-travel" },
          { name: "Reiserücktrittsversicherung", href: "/privatversicherung/reiseruecktrittsversicherung" },
          { name: "Übersicht", href: "/privatversicherung/uebersicht" },
          { name: "Leistungen von A-Z", href: "/privatversicherung/leistungen-a-bis-z" },
        ],
      },
    ],
  },
  {
    name: "Gewerbeversicherung",
    href: "/gewerbeversicherung",
    mega: true,
    groups: [
      {
        title: "Avale & Kautionen",
        items: [
          { name: "Bürgschaften & Avalkredite", href: "/gewerbeversicherung/buergschaften-avalkredite" },
          { name: "Vermögensschadenhaftpflicht", href: "/gewerbeversicherung/vermoegensschadenhaftpflicht" },
          { name: "Gewerbliche Mietkautionen", href: "/gewerbeversicherung/gewerbliche-mietkautionen" },
        ],
      },
      {
        title: "Gebäude & Büro",
        items: [
          { name: "Betriebshaftpflicht", href: "/gewerbeversicherung/betriebshaftpflicht" },
          { name: "Gebäudeversicherung (Gewerbe)", href: "/gewerbeversicherung/gebaeudeversicherung" },
          { name: "Glasversicherung", href: "/gewerbeversicherung/glasversicherung" },
          { name: "Elektronikversicherung", href: "/gewerbeversicherung/elektronikversicherung" },
          { name: "Inhaltsversicherung", href: "/gewerbeversicherung/inhaltsversicherung" },
        ],
      },
      {
        title: "Bauwesen",
        items: [
          { name: "Bauherrenhaftpflicht", href: "/gewerbeversicherung/bauherrenhaftpflicht" },
          { name: "Bauleistungsversicherung", href: "/gewerbeversicherung/bauleistungsversicherung" },
          { name: "Feuerrohbauversicherung", href: "/gewerbeversicherung/feuerrohbauversicherung" },
        ],
      },
      {
        title: "Fahrzeuge",
        items: [
          { name: "Kfz-Versicherung (Gewerbe)", href: "/gewerbeversicherung/kfz-versicherung" },
          { name: "Flottenversicherung", href: "/gewerbeversicherung/flottenversicherung" },
        ],
      },
      {
        title: "Mitarbeiter",
        items: [
          { name: "Betriebliche Altersversorgung", href: "/gewerbeversicherung/betriebliche-altersversorgung" },
          { name: "Betriebliche Krankenversicherung", href: "/gewerbeversicherung/betriebliche-krankenversicherung" },
          { name: "Betriebliche Unfallversicherung", href: "/gewerbeversicherung/betriebliche-unfallversicherung" },
        ],
      },
      {
        title: "Weitere Produkte",
        items: [
          { name: "Cyber-Versicherung", href: "/gewerbeversicherung/cyber-versicherung" },
          { name: "Firmenrechtsschutz", href: "/gewerbeversicherung/firmenrechtsschutz" },
          { name: "Übersicht", href: "/gewerbeversicherung/uebersicht" },
          { name: "Leistungen von A-Z", href: "/gewerbeversicherung/leistungen-a-bis-z" },
        ],
      },
    ],
  },
  { name: "Baufinanzierung", href: "/baufinanzierung" },
  { name: "World of Kundler", href: "/world-of-kundler", nowrap: true },
  { name: "Kontakt", href: "/kontakt" },
  { name: "Blog", href: "/blog" },
  { name: "Impressum", href: "/impressum" },
  { name: "Datenschutz", href: "/datenschutz" },
  { name: "Barrierefreiheit", href: "/barrierefreiheit" },
];

function useClickAway<T extends HTMLElement>(onAway: () => void) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) onAway();
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [onAway]);
  return ref;
}

export default function NavigationHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const [openMobile, setOpenMobile] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "auto";
    return () => void (document.body.style.overflow = "auto");
  }, [isMenuOpen]);

  const closeAll = () => {
    setIsMenuOpen(false);
    setActiveMega(null);
    setOpenMobile(null);
  };

  const megaRef = useClickAway<HTMLDivElement>(() => setActiveMega(null));

  return (
    <>
      {/* Social bar */}
      <div
        className="fixed left-0 right-0 z-[70] bg-black/90 border-b border-white/10"
        style={{ top: 0, height: SOCIAL_BAR_H }}
      >
        <div className="max-w-[1440px] mx-auto h-full px-6 flex items-center justify-end gap-4 text-xs">
          <a href="https://www.facebook.com/Kundler" target="_blank" className="text-white/80 hover:text-white">Facebook</a>
          <a href="https://www.instagram.com/Kundler" target="_blank" className="text-white/80 hover:text-white">Instagram</a>
          <a href="https://www.linkedin.com/company/kundler" target="_blank" className="text-white/80 hover:text-white">LinkedIn</a>
        </div>
      </div>

      {/* Main header */}
      <header
        className="fixed left-0 right-0 z-[69] bg-black/95 backdrop-blur supports-[backdrop-filter]:backdrop-blur-xl border-b border-white/10 shadow-[0_8px_20px_-12px_rgba(0,0,0,0.6)]"
        style={{ top: SOCIAL_BAR_H, height: MAIN_BAR_H }}
      >
        <div className="max-w-[1440px] mx-auto h-full px-6 grid grid-cols-[auto,1fr,auto] items-center gap-4">
          {/* Logo */}
          <Link href="/" className="shrink-0" aria-label="Kundler Startseite">
            <img
              src="https://kundler.com/wp-content/uploads/2024/12/logo.svg"
              alt="Kundler"
              className="h-9 w-auto"
            />
          </Link>

          {/* Centered menu */}
          <nav className="hidden lg:block min-w-0">
            <ul className="flex flex-nowrap items-center justify-center gap-2">
              {TOP_ITEMS.map((item: any) => {
                const withMega = !!(item.mega && item.groups);
                return (
                  <li
                    key={item.name}
                    className="relative"
                    onMouseEnter={() => withMega && setActiveMega(item.name)}
                    // no onMouseLeave here to avoid flicker; the panel controls closing
                  >
                    <Link
                      href={item.href}
                      className={`px-3 py-2 rounded-md text-[16px] font-medium text-white hover:text-white hover:bg-white/5 flex items-center gap-1 ${item.nowrap ? "whitespace-nowrap" : ""}`}
                    >
                      {item.name}
                      {withMega && <ChevronDown size={16} className="opacity-80" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right: mobile menu toggle only (search removed) */}
          <div className="h-full flex items-center justify-end gap-2">
            <button
              onClick={() => {
                setIsMenuOpen((s) => !s);
                setActiveMega(null);
              }}
              aria-label="Menü"
              className="p-2 text-white/90 hover:text-white lg:hidden"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* FIXED Mega menu panel (no hover gap; sits directly under header) */}
      {activeMega && (
        <div
          className="fixed left-0 right-0 z-[68]"
          style={{ top: HEADER_TOTAL }} // <- no extra px, eliminates hover gap
          onMouseLeave={() => setActiveMega(null)}
        >
          <div className="max-w-[1440px] mx-auto px-3">
            <div
              ref={megaRef}
              className="mx-auto w-[1100px] max-w-[95vw] bg-[#0b0b0b] border border-white/10 rounded-xl shadow-2xl p-6 pt-7 /* internal top pad gives perceived breathing room */ grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            >
              {TOP_ITEMS.find((i) => i.name === activeMega)?.groups?.map((group: any, idx: number) => (
                <div key={idx} className="min-w-[220px]">
                  {group.title && (
                    <div className="text-xs uppercase tracking-wider text-white/70 mb-2 whitespace-nowrap">
                      {group.title}
                    </div>
                  )}
                  <ul className="space-y-1">
                    {group.items.map((g: any) => (
                      <li key={g.name}>
                        <Link
                          href={g.href}
                          onClick={closeAll}
                          className="text-[15px] text-white hover:text-white flex items-center gap-1 py-1.5 whitespace-nowrap"
                        >
                          <ChevronRight size={14} className="opacity-70" />
                          {g.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile drawer */}
      <div
        className={`fixed left-0 right-0 bottom-0 z-[75] bg-[#0b0b0b] border-t border-white/10 overflow-y-auto transition-transform duration-200 lg:hidden ${
          isMenuOpen ? "translate-y-0" : "translate-y-2 opacity-0 pointer-events-none"
        }`}
        style={{ top: HEADER_TOTAL }}
      >
        <div className="px-6 py-5">
          {TOP_ITEMS.map((item: any) => {
            const hasMega = item.mega && item.groups;
            const isOpen = openMobile === item.name;

            if (!hasMega) {
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={closeAll}
                  className="block py-3 text-lg text-white hover:text-white border-b border-white/10"
                >
                  {item.name}
                </Link>
              );
            }

            return (
              <div key={item.name} className="border-b border-white/10">
                <button
                  onClick={() => setOpenMobile((v) => (v === item.name ? null : item.name))}
                  className="w-full py-3 text-left text-lg text-white hover:text-white flex items-center justify-between"
                >
                  <span>{item.name}</span>
                  <ChevronDown size={18} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && (
                  <div className="pb-3">
                    {item.groups.map((g: any, idx: number) => (
                      <div key={idx} className="pl-3">
                        {g.title && <div className="text-xs uppercase text-white/70 mt-2 mb-1">{g.title}</div>}
                        <ul className="mb-2">
                          {g.items.map((l: any) => (
                            <li key={l.name}>
                              <Link
                                href={l.href}
                                onClick={closeAll}
                                className="block py-2 text-white/90 hover:text-white"
                              >
                                {l.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Spacer so page content never hides under the fixed bars */}
      <div style={{ height: HEADER_TOTAL }} />
    </>
  );
}
