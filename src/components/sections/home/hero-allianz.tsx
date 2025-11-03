"use client";
import React from "react";
import { HEADER_TOTAL } from "./navigation-header"; // adjust path if needed

const HeroAllianz = () => {
  return (
    <section className="relative w-full overflow-hidden bg-black text-white">
      {/* Background video (desktop) */}
      <video
        className="absolute inset-0 w-full h-full object-cover hidden md:block"
        autoPlay
        loop
        muted
        playsInline
        poster="https://kundler.com/wp-content/uploads/2024/12/allianz-kundler-versicherung-berlin-goldelse-logo.webp"
      >
        <source
          src="https://kundler.com/wp-content/uploads/2025/05/allianz-kundler-imagevideo-short-muted-4k.webm"
          type="video/mp4"
        />
      </video>

      {/* Fallback image (mobile) */}
      <div
        className="absolute inset-0 md:hidden"
        style={{
          backgroundImage:
            "url('https://kundler.com/wp-content/uploads/2024/12/allianz-kundler-versicherung-berlin-goldelse-logo.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Content area: full viewport minus fixed header */}
      <div
        className="relative z-10 flex items-center"
        style={{
          minHeight: `calc(100svh - ${HEADER_TOTAL}px)`,
          paddingTop: 16,
          paddingBottom: 32,
        }}
      >
        <div className="container mx-auto px-6">
          <div className="max-w-3xl">
            <div className="uppercase tracking-wide text-sm md:text-base font-semibold text-[#00c4f4] mb-2">
              ALLIANZ VERSICHERUNG BERLIN
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-3">
              Die Gegenwart wartet nicht.
            </h1>
            <p className="text-lg md:text-2xl font-light text-gray-200">
              Große Pläne brauchen einen verlässlichen Partner.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroAllianz;
