// src/app/[category]/[slug]/page.tsx
import NavigationHeader from "@/components/sections/home/navigation-header";
import Footer from "@/components/sections/home/FooterKundler";
import { notFound } from "next/navigation";
import { findService, getAllParams } from "@/data/kundler-services";

export const dynamicParams = true;

export async function generateStaticParams() {
  return getAllParams();
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const service = findService(category, slug);

  if (!service) notFound();

  return (
    <main className="min-h-screen bg-black text-white">
      <NavigationHeader />

      {/* Apple-like “full bleed” hero */}
      <section className="relative pt-[calc(2.25rem+72px)] min-h-[80vh] flex items-end">
        {/* Video / image background */}
        {service.hero?.video ? (
          <video
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            poster={service.hero.video.poster}
          >
            <source src={service.hero.video.src} type="video/mp4" />
          </video>
        ) : service.hero?.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={service.hero.image}
            alt={service.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div
            className="absolute inset-0"
            style={{ background: service.gradient }}
          />
        )}

        {/* Readability overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

        {/* Copy */}
        <div className="relative z-10 w-full">
          <div className="max-w-[1200px] mx-auto px-6 pb-16">
            <h1 className="text-[42px] md:text-[88px] leading-[0.95] font-semibold tracking-tight">
              {service.name}
            </h1>
            <p className="mt-4 text-2xl md:text-4xl text-white/90 max-w-3xl">
              {service.tagline}
            </p>
            <p className="mt-6 text-lg md:text-2xl text-white/80 max-w-4xl">
              {service.description}
            </p>
            {service.priceNote && (
              <p className="mt-6 text-base md:text-lg text-white/70">
                {service.priceNote}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* “Everything you need” light section */}
      <section className="bg-white text-[#1d1d1f] py-24 md:py-36">
        <div className="max-w-[1100px] mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Alles, was zählt. An einem Ort.
          </h2>
          <p className="mt-5 text-xl md:text-2xl text-[#6e6e73] max-w-3xl mx-auto">
            Präzise Leistungen, klare Tarife, einfache Abwicklung – digital und persönlich.
          </p>
        </div>
      </section>

      {/* Features grid (dark) */}
      <section className="bg-black py-24 md:py-36">
        <div className="max-w-[1100px] mx-auto px-6">
          <h3 className="text-3xl md:text-5xl font-semibold text-center mb-14 tracking-tight">
            Starke Leistungen
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.features.map((f, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-3xl p-8 md:p-10 border border-white/10 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm"
              >
                <div
                  className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition"
                  style={{ backgroundColor: service.color }}
                />
                <div className="relative z-10">
                  <div
                    className="w-12 h-12 rounded-xl mb-5 flex items-center justify-center bg-white/10"
                    style={{ boxShadow: `0 0 40px ${service.color}40` }}
                  >
                    {/* check icon */}
                    <svg width="24" height="24" viewBox="0 0 24 24" className="text-white" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-lg md:text-2xl">{f}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Optional stats (light) */}
      {service.stats && service.stats.length > 0 && (
        <section className="bg-[#f5f5f7] text-[#1d1d1f] py-24 md:py-36">
          <div className="max-w-[1100px] mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
              {service.stats.map((s, idx) => (
                <div key={idx}>
                  <div
                    className="text-5xl md:text-7xl font-semibold"
                    style={{ color: service.color }}
                  >
                    {s.value}
                  </div>
                  <p className="mt-2 text-lg text-[#6e6e73]">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why (dark gradient band) */}
      <section
        className="relative py-24 md:py-36 overflow-hidden"
        style={{ background: service.gradient }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/30" />
        <div className="relative z-10 max-w-[1100px] mx-auto px-6 text-center">
          <h3 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Warum {service.name}?
          </h3>
          <p className="mt-5 text-lg md:text-2xl text-white/90 max-w-4xl mx-auto">
            Leistungsstark, verständlich, flexibel – und mit persönlicher Begleitung durch die Allianz Generalvertretung Kundler.
          </p>
        </div>
      </section>

      {/* CTA (light) */}
      <section className="bg-white text-[#1d1d1f] py-24 md:py-36">
        <div className="max-w-[900px] mx-auto px-6 text-center">
          <h3 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Jetzt unverbindlich beraten lassen.
          </h3>
          {service.priceNote && (
            <p className="mt-4 text-lg text-[#6e6e73]">{service.priceNote}</p>
          )}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/kontakt"
              className="inline-block bg-[#0071e3] text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-[#0077ed] transition"
            >
              Termin anfragen
            </a>
            <a
              href="/kontakt"
              className="inline-block border-2 border-[#0071e3] text-[#0071e3] px-8 py-4 rounded-full text-lg font-medium hover:bg-[#0071e3]/10 transition"
            >
              Rückruf wünschen
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
