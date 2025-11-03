import NavigationHeader from "@/components/sections/home/navigation-header";
import HeroAllianz from "@/components/sections/home/hero-allianz";
import ModernizationShowcase from "@/components/sections/home/modernization-showcase";
import StatsKundler from "@/components/sections/home/stats-kundler";
import TeamBannerCarousel from "@/components/sections/home/TeamBannerCarousel";
import PartnersShowcase from "@/components/sections/home/PartnersShowcase";
import ServiceKontakt from "@/components/sections/home/service-kontakt";
import ExperienceFloatingHero from "@/components/sections/home/experience-floating-hero";
import WorldOfKundler from "@/components/sections/home/world-of-kundler";
import EventsHeroCarousel from "@/components/sections/home/EventsHeroCarousel";
import NewsShowcase from "@/components/sections/home/NewsShowcase";
import LocationsApple from "@/components/sections/home/LocationsApple";
import ContactCtaApple from "@/components/sections/home/ContactCtaApple";
import FaqApple from "@/components/sections/home/FaqApple";
import InstagramApple from "@/components/sections/home/InstagramApple";
import FooterKundler from "@/components/sections/home/FooterKundler";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* --- Global Navigation --- */}
      <NavigationHeader />

      {/* --- Page Body --- */}
      <div className="pt-[44px]">
        {/* Hero Section */}
        <HeroAllianz />

        {/* Modernization / Services Intro */}
        <ModernizationShowcase />

        {/* Contact / Services Overview */}
        <ServiceKontakt />

        {/* Floating Experience (visual hero animation section) */}
        <ExperienceFloatingHero />

        {/* Team Section (Carousel with animated titles) */}
        <TeamBannerCarousel />

        {/* Partners Logo Showcase */}
        <PartnersShowcase />

        {/* Floating World of Kundler Section */}
        <WorldOfKundler />

        {/* Stats Section */}
        <div className="pt-3">
          <StatsKundler />
        </div>

        {/* Events Carousel */}
        <EventsHeroCarousel />

        {/* News Section (Apple-style blog cards) */}
        <NewsShowcase />

        {/* Locations Section (Apple store-like contact cards) */}
        <LocationsApple />

        {/* Contact CTA Banner */}
        <ContactCtaApple />

        {/* FAQ Accordion (Apple-style interaction) */}
        <FaqApple />

        {/* Instagram Feed Showcase */}
        <InstagramApple />

        {/* Footer */}
        <FooterKundler />
      </div>
    </main>
  );
}
