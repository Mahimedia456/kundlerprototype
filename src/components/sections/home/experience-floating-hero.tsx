"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const ExperienceFloatingHero = () => {
  return (
    <section className="relative w-full min-h-[760px] bg-white overflow-hidden text-center flex flex-col items-center justify-center font-sf-pro-text">
      {/* --- Top Text --- */}
      <div className="z-10 pt-[60px] px-6">
        <p className="uppercase text-[13px] tracking-[0.25em] text-[#6e6e73] mb-3">
          Allianz Kundler
        </p>

        <h2 className="font-semibold text-[#111111] text-[40px] md:text-[56px] leading-[1.08] tracking-[-0.02em] font-sf-pro-display">
          Über 20 Jahre Erfahrung in <br className="hidden sm:block" />
          Versicherung und Finanzierung
        </h2>

        <p className="mt-4 text-[17px] md:text-[19px] leading-relaxed text-[#333333] max-w-[820px] mx-auto font-sf-pro-display">
          Seit zwei Jahrzehnten schaffen wir in Deutschland Sicherheit für Menschen
          und Unternehmen. Mit individuellen Lösungen und persönlicher Beratung
          schützen wir, was Ihnen wichtig ist. Ihre Zukunft ist unser Fokus.
        </p>
      </div>

      {/* --- Floating 3D Icon --- */}
      <motion.div
        className="relative mt-12 w-[600px] h-[400px] flex items-center justify-center"
        animate={{ y: [0, -20, 0] }}
        transition={{
          duration: 6,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      >
        <Image
          src="https://kundler.com/wp-content/uploads/2025/09/allianz-kundler-kunden-beratung-lounge-bereich-agentur-geo.webp"
          alt="Symbol für Allianz Erfahrung"
          fill
          sizes="(max-width: 768px) 80vw, 600px"
          className="object-contain drop-shadow-[0_20px_100px_rgba(0,0,0,0.15)]"
          priority
          unoptimized
        />
      </motion.div>

      {/* --- Bottom Text --- */}
      <div className="z-10 mt-10 px-6 max-w-[900px] text-[#444444] text-[15px] md:text-[16px] leading-relaxed">
        Vertrauen Sie auf unsere langjährige Erfahrung und die Stärke der Allianz Produkte. 
        Ob bei Versicherung oder Finanzierung – wir sind für Sie da. <br />
        Wir freuen uns auf Ihren Kontakt!{" "}
        <span className="text-[#000000] font-medium">
          Ihre Allianz David Patrick Kundler.
        </span>
      </div>
    </section>
  );
};

export default ExperienceFloatingHero;
