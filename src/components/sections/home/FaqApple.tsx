"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

type QA = { q: string; a: string };

const FAQS: QA[] = [
  {
    q: "Warum gilt Allianz Kundler als Nummer 1?",
    a: "Wir kombinieren über 20 Jahre Erfahrung mit mehrfach ausgezeichneter Beratung, schnellen Prozessen und persönlicher Erreichbarkeit. Als eine der erfolgreichsten Allianz-Generalvertretungen in Deutschland setzen wir auf nachhaltige Lösungen, die wirklich passen.",
  },
  {
    q: "Engagiert sich Allianz Kundler für soziale Themen?",
    a: "Ja. Wir unterstützen Projekte in Sport, Bildung und sozialen Initiativen – von Nachwuchsförderung bis zu Charity-Events – und verbinden so Verantwortung mit echter Nähe zur Community.",
  },
  {
    q: "Welche Privatversicherungen bietet Allianz Kundler?",
    a: "Von Haftpflicht, Hausrat, Wohngebäude und Rechtsschutz über Kfz, Reise und Tier bis zur Gesundheits- und Altersvorsorge (z. B. private Krankenversicherung, Krankenzusatz, Pflege, Risiko­lebensversicherung, Altersvorsorge).",
  },
  {
    q: "Welche Gewerbeversicherungen bietet Allianz Kundler?",
    a: "Wir beraten Unternehmen vom Start-up bis zum Mittelstand: Betriebshaftpflicht, Cyber, Inhalts-/Elektronik-/Gebäude, Transport, Flotten, Rechtsschutz sowie Mitarbeiterlösungen wie betriebliche Altersversorgung und Krankenversicherung.",
  },
  {
    q: "Warum sollte ich mich für Allianz Kundler entscheiden?",
    a: "Weil Sie bei uns keinen Standard bekommen: Wir hören zu, planen mit Ihnen und begleiten langfristig – mit digitalen Services, festen Ansprechpartner:innen und klaren Empfehlungen statt Fachchinesisch.",
  },
  {
    q: "Wo finde ich die Allianz Generalvertretung Kundler?",
    a: "Sie erreichen uns in Berlin (Kurfürstendamm 136, 10711 Berlin) und Lübeck (Grosse Burgstrasse 23, 23552 Lübeck). Termine sind vor Ort oder digital möglich – wir richten uns nach Ihnen.",
  },
];

/** Apple-ish accordion item with smooth height animation */
function FaqItem({ qa }: { qa: QA }) {
  const [open, setOpen] = useState(false);
  const contentId = useId();

  return (
    <div className="border-b border-neutral-200/80">
      <button
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => setOpen((s) => !s)}
        className="group w-full py-4 md:py-5 flex items-center justify-between gap-6 text-left"
      >
        <span className="text-[16px] md:text-[18px] text-[#111]">
          {qa.q}
        </span>
        <span
          className={`shrink-0 rounded-full border border-neutral-300/80 p-1.5 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        >
          <ChevronDown className="h-4 w-4 text-neutral-500" />
        </span>
      </button>

      {/* animated container */}
      <div
        id={contentId}
        role="region"
        aria-labelledby={contentId}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pb-4 md:pb-5 text-[15px] leading-relaxed text-neutral-700">
            {qa.a}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FaqApple() {
  return (
    <section aria-labelledby="faq-heading" className="bg-white">
      <div className="mx-auto max-w-[900px] px-6 md:px-8 lg:px-10 py-16 md:py-20">
        <p className="text-center uppercase tracking-[0.25em] text-[11px] text-neutral-500">
          Allianz Kundler
        </p>
        <h2
          id="faq-heading"
          className="mt-2 text-center text-[28px] md:text-[40px] font-semibold tracking-tight text-[#111]"
        >
          FAQ zu Allianz Kundler
        </h2>

        <div className="mt-8 md:mt-10 rounded-2xl bg-white ring-1 ring-black/5 shadow-[0_14px_50px_-28px_rgba(0,0,0,0.35)]">
          <div className="divide-y divide-neutral-200/80 px-4 md:px-6">
            {FAQS.map((qa, i) => (
              <FaqItem key={i} qa={qa} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
