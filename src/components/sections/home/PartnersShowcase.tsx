"use client";

import Image from "next/image";
import { motion } from "framer-motion";

// Replace with your brand / stock / splash logos
const partners = [
  "https://cdn-icons-png.flaticon.com/512/5968/5968292.png", // Google
  "https://cdn-icons-png.flaticon.com/512/5968/5968705.png", // Microsoft
  "https://cdn-icons-png.flaticon.com/512/5968/5968520.png", // Adobe
  "https://cdn-icons-png.flaticon.com/512/174/174857.png", // LinkedIn
  "https://cdn-icons-png.flaticon.com/512/5968/5968764.png", // Apple
  "https://cdn-icons-png.flaticon.com/512/5968/5968672.png", // Meta
  "https://cdn-icons-png.flaticon.com/512/5968/5968866.png", // Amazon
  "https://cdn-icons-png.flaticon.com/512/5968/5968702.png", // IBM
  "https://cdn-icons-png.flaticon.com/512/882/882747.png", // Slack
  "https://cdn-icons-png.flaticon.com/512/882/882709.png", // Atlassian
];

// Duplicate list for infinite loop effect
const duplicated = [...partners, ...partners];

export default function PartnersMarquee() {
  return (
    <section className="relative w-full bg-white py-20 overflow-hidden">
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
          Unsere Partner
        </h2>
        <p className="text-gray-500 mt-2 text-[16px]">
          Wir arbeiten mit führenden Marken zusammen, um innovative Lösungen zu schaffen.
        </p>
      </div>

      {/* Continuous Marquee */}
      <div className="relative w-full overflow-hidden">
        <motion.div
          className="flex gap-16 items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 25,
            ease: "linear",
          }}
        >
          {duplicated.map((logo, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-[140px] h-[80px] relative grayscale hover:grayscale-0 opacity-80 hover:opacity-100 transition duration-300"
            >
              <Image
                src={logo}
                alt={`Partner ${i}`}
                fill
                className="object-contain"
                unoptimized
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
