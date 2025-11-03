// src/data/kundler-services.ts

export type ServiceEntry = {
  name: string;
  category: string;               // e.g. "privatversicherung"
  slug: string;                    // e.g. "haftpflichtversicherung"
  tagline: string;
  description: string;
  priceNote?: string;              // optional small note for CTA section
  color: string;                   // key accent color (e.g. Kundler blue)
  gradient: string;                // background gradient
  hero?: {
    video?: { src: string; poster?: string };
    image?: string;
  };
  features: string[];              // bullet points (shows in grid)
  stats?: { label: string; value: string }[]; // optional 3-up stats
};

// ---- Global accent preset (feel free to tweak) ----
const kundlerBlue = "#00c4f4";
const darkGradient = "linear-gradient(135deg, #0b0b0b 0%, #121212 100%)";
const blueGradient = "linear-gradient(135deg, #04212a 0%, #073547 40%, #0a4e66 100%)";

// ---- EXAMPLES (add as many as you want) ----
export const SERVICES: ServiceEntry[] = [
  // AGENTUR
  {
    category: "agentur",
    slug: "ueber-uns",
    name: "Über uns",
    tagline: "Kompetenz, Erfahrung und Nähe.",
    description:
      "Als Allianz Generalvertretung in Berlin begleiten wir Privat- und Firmenkunden mit maßgeschneiderten Lösungen – persönlich, digital und zuverlässig.",
    color: kundlerBlue,
    gradient: blueGradient,
    hero: {
      video: {
        src: "https://kundler.com/wp-content/uploads/2025/05/allianz-kundler-imagevideo-short-muted-4k.webm",
        poster: "https://kundler.com/wp-content/uploads/2024/12/allianz-kundler-versicherung-berlin-goldelse-logo.webp",
      },
    },
    priceNote: "Individuelle Beratung • Transparent • Persönlich erreichbar",
    features: [
      "Persönliche Ansprechpartner",
      "Hohe Servicequalität & schnelle Erreichbarkeit",
      "Digitale Prozesse – einfache Abwicklung",
      "Starkes Partnernetzwerk",
      "Ausgezeichnete Beratungskompetenz",
      "Langjährige Kundenzufriedenheit",
    ],
    stats: [
      { value: "25+ Jahre", label: "Erfahrung" },
      { value: "10.000+", label: "betreute Kunden" },
      { value: "100%", label: "Fokus auf Qualität" },
    ],
  },

  // PRIVAT
  {
    category: "privatversicherung",
    slug: "haftpflichtversicherung",
    name: "Haftpflichtversicherung",
    tagline: "Finanzieller Schutz bei Missgeschicken.",
    description:
      "Die private Haftpflicht schützt Sie zuverlässig vor hohen Schadensersatzforderungen – weltweit und in vielen Lebenslagen.",
    color: kundlerBlue,
    gradient: blueGradient,
    features: [
      "Umfassender Schutz bei Personen- & Sachschäden",
      "Weltweite Deckung inkl. Mietsachschäden",
      "Absicherung für Familien & Paare",
      "Abwehr unberechtigter Ansprüche (passiver Rechtsschutz)",
      "Flexible Deckungssummen",
      "Optionale Bausteine für Ihren Bedarf",
    ],
    stats: [
      { value: "ab 5 Mio.", label: "Deckungssumme (optional höher)" },
      { value: "24/7", label: "Schadenmeldung digital" },
      { value: "✓", label: "Individuell erweiterbar" },
    ],
    priceNote: "Attraktive Beiträge – lassen Sie sich individuell beraten.",
  },
  {
    category: "privatversicherung",
    slug: "wohngebaeudeversicherung",
    name: "Wohngebäudeversicherung",
    tagline: "Ihr Zuhause, umfassend abgesichert.",
    description:
      "Schützt Haus & Nebengebäude vor Feuer, Leitungswasser, Sturm/Hagel und optional Elementargefahren – passgenau für Ihre Immobilie.",
    color: kundlerBlue,
    gradient: blueGradient,
    features: [
      "Schutz vor klassischen und erweiterten Gefahren",
      "Individuelle Risikoanalyse & Tarifierung",
      "Schnelle Schadenregulierung",
      "Optional: Elementarschäden & Photovoltaik",
      "Neuwertentschädigung",
      "Digitale Dokumente & Service",
    ],
  },

  // GEWERBE
  {
    category: "gewerbeversicherung",
    slug: "cyber-versicherung",
    name: "Cyber-Versicherung",
    tagline: "Sicherheit für Ihre digitalen Werte.",
    description:
      "Absicherung gegen Cyberangriffe, Betriebsunterbrechung und Datenverluste – inkl. Notfallhilfe, Forensik & PR-Unterstützung.",
    color: kundlerBlue,
    gradient: blueGradient,
    features: [
      "Soforthilfe bei Cybervorfällen (24/7)",
      "Forensik, IT-Wiederherstellung & Rechtsbeistand",
      "Betriebsunterbrechung & Ertragsausfall",
      "Haftpflicht bei Datenschutzverletzungen",
      "PR- & Krisenkommunikation",
      "Risikoprävention & Sensibilisierung",
    ],
    stats: [
      { value: "24/7", label: "Incident Response" },
      { value: "GDPR", label: "Datenschutz-Support" },
      { value: "€", label: "Schutz vor Ausfällen" },
    ],
    priceNote: "Tarife passend zur Unternehmensgröße & Branche.",
  },
];

// ---- Helpers to find by route ----
export function getAllParams() {
  return SERVICES.map((s) => ({ category: s.category, slug: s.slug }));
}

export function findService(category: string, slug: string) {
  return SERVICES.find(
    (s) => s.category === decodeURIComponent(category) && s.slug === decodeURIComponent(slug),
  );
}
