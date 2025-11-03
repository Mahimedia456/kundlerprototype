"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, ShieldCheck, Zap, Fingerprint, ArrowUpRight, Mail } from "lucide-react";

type Feature = {
  title: string;
  text: string;
  icon: React.ReactNode;
};

type Action = {
  label: string;
  href: string;
  icon?: React.ReactNode;
  subtle?: boolean;
};

export default function ServiceKontakt() {
  /** ---------------------------------------------
   *  EDIT ONLY THIS CONFIG TO USE YOUR EXACT ASSETS
   *  --------------------------------------------- */
  const features: Feature[] = [
    {
      title: "FLEXIBEL",
      text:
        "Wir beraten Sie gerne am Telefon, per E-Mail oder auch persönlich vor Ort in Berlin und Lübeck.",
      icon: <Zap className="w-6 h-6" />,
    },
    {
      title: "EXKLUSIV",
      text:
        "Wir bieten all unseren Kunden individuell auf ihre Bedürfnisse zugeschnittene Lösungen.",
      icon: <Fingerprint className="w-6 h-6" />,
    },
    {
      title: "SCHNELL",
      text:
        "Wir legen großen Wert auf eine unkomplizierte und schnelle Abwicklung Ihrer Anfragen.",
      icon: <ShieldCheck className="w-6 h-6" />,
    },
    {
      title: "ZUVERLÄSSIG",
      text:
        "Seit über 20 Jahren stehen wir für höchste Standards und langfristige Kundenbeziehungen.",
      icon: <ShieldCheck className="w-6 h-6" />,
    },
  ];

  const actionsRow1: Action[] = [
    { label: "eVB-Nummer Antrag", href: "/evb", icon: <ArrowUpRight className="w-4 h-4" /> },
    { label: "Schaden melden", href: "/schaden", icon: <ArrowUpRight className="w-4 h-4" /> },
  ];

  const actionsRow2: Action[] = [
    { label: "Adresse ändern", href: "/adresse", icon: <ArrowUpRight className="w-4 h-4" /> },
    { label: "Termin vereinbaren", href: "/termin", icon: <ArrowUpRight className="w-4 h-4" /> },
  ];

  const actionsRow3: Action[] = [
    { label: "Direkt anrufen", href: "tel:+491234567890", icon: <Phone className="w-4 h-4" /> },
    { label: "Kontaktformular", href: "/kontakt", icon: <Mail className="w-4 h-4" /> },
  ];

  // Right-side contact card (replace with your real image/avatar/name)
  const contact = {
    name: "Geneviève Müller",
    role: "Ihre Ansprechpartnerin",
    // Use your real team image here:
    photo:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1600&auto=format&fit=crop",
    // Optional small logo in the chip (e.g., Allianz), use your asset:
    logo:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Allianz.svg/512px-Allianz.svg.png",
  };

  return (
    <section className="w-full bg-black">
      {/* Top features: airy Apple-style spacing */}
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-16 py-16 md:py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((f, i) => (
            <div key={i} className="group">
              <div className="text-[#00c4f4] opacity-90 group-hover:opacity-100 transition">
                {f.icon}
              </div>
              <h3 className="mt-4 text-white text-[22px] font-semibold tracking-tight">
                {f.title}
              </h3>
              <p className="mt-3 text-white/70 leading-relaxed text-[14px]">
                {f.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Service & Kontakt split section */}
      <div className="w-full bg-[#0a0a0a]">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-16 py-10 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
            {/* Left: purple panel with actions */}
            <div className="relative rounded-[18px] overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,#6b00f7_0%,#7a19ff_35%,#8b2dff_65%,#9c3dff_100%)]" />
              <div className="relative p-6 md:p-8 lg:p-10">
                <h2 className="text-white text-[24px] md:text-[28px] font-semibold tracking-tight">
                  SERVICE & KONTAKT
                </h2>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* row 1 */}
                  {actionsRow1.map((a) => (
                    <CardButton key={a.label} {...a} />
                  ))}
                  {/* row 2 */}
                  {actionsRow2.map((a) => (
                    <CardButton key={a.label} {...a} />
                  ))}
                  {/* row 3 */}
                  {actionsRow3.map((a) => (
                    <CardButton key={a.label} {...a} subtle />
                  ))}
                </div>
              </div>
            </div>

            {/* Right: hero image with overlay chip */}
            <div className="relative rounded-[18px] overflow-hidden bg-white/5 border border-white/10">
              <div className="relative h-[460px] md:h-[520px]">
                <Image
                  src={contact.photo}
                  alt={contact.name}
                  fill
                  unoptimized
                  className="object-cover"
                  sizes="(min-width:1024px) 50vw, 100vw"
                />
                {/* slight vignette */}
                <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_60%,transparent,rgba(0,0,0,.25))]" />
              </div>

              {/* contact chip */}
              <div className="absolute left-5 right-5 bottom-5">
                <div className="backdrop-blur-md bg-white/90 text-black rounded-xl shadow-2xl border border-black/5 overflow-hidden">
                  <div className="flex items-center gap-3 px-4 py-3">
                    <div className="relative shrink-0 w-8 h-8 rounded-full overflow-hidden ring-1 ring-black/5">
                      <Image
                        src={contact.photo}
                        alt=""
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[14px] font-semibold leading-tight truncate">
                        {contact.name}
                      </div>
                      <div className="text-[12px] text-black/70 leading-tight">
                        {contact.role}
                      </div>
                    </div>
                    <div className="ml-auto h-6 w-px bg-black/10" />
                    <div className="shrink-0 w-7 h-7 relative opacity-80">
                      <Image
                        src={contact.logo}
                        alt="Logo"
                        fill
                        unoptimized
                        className="object-contain"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* /Right */}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Small button card used in the purple panel */
function CardButton({ label, href, icon, subtle }: { label: string; href: string; icon?: React.ReactNode; subtle?: boolean }) {
  return (
    <Link
      href={href}
      className={`group relative rounded-[12px] px-4 py-4 flex items-center justify-between transition
        ${subtle
          ? "bg-white/8 hover:bg-white/12 border border-white/15 text-white"
          : "bg-white/10 hover:bg-white/15 border border-white/20 text-white"}
      `}
    >
      <span className="text-[14px] font-medium">{label}</span>
      <span className="shrink-0 text-white/80 group-hover:text-white">
        {icon ?? <ArrowUpRight className="w-4 h-4" />}
      </span>
    </Link>
  );
}
