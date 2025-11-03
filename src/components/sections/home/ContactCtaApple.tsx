"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ContactCtaApple() {
  return (
    <section className="relative bg-[#f5f5f7] text-center py-16 md:py-24">
      <div className="max-w-[900px] mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-semibold text-[#111] mb-4">
          Fragen zu einer Versicherung?
        </h2>
        <p className="text-[#555] text-lg mb-8">
          Wir freuen uns auf Ihren Kontakt. Lassen Sie uns gemeinsam die beste Lösung für Sie finden.
        </p>
        <Link
          href="/kontakt"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0071e3] text-white font-medium hover:bg-[#005bb5] transition"
        >
          Kostenlose Beratung
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
