import NavigationHeader from "@/components/sections/home/navigation-header";
import Footer from "@/components/sections/home/FooterKundler";
import Link from "next/link";
import Image from "next/image";

const services = [
  {
    id: "apple-music",
    name: "Apple Music",
    description: "Over 100 million songs. Three months on us.",
    color: "#FA2D48",
    slug: "apple-music"
  },
  {
    id: "apple-tv-plus",
    name: "Apple TV+",
    description: "Stream award-winning Apple Originals on every screen.",
    color: "#000000",
    slug: "apple-tv-plus"
  },
  {
    id: "apple-arcade",
    name: "Apple Arcade",
    description: "Over 200 incredibly fun games. No ads. No in-app purchases.",
    color: "#FA6418",
    slug: "apple-arcade"
  },
  {
    id: "icloud",
    name: "iCloud+",
    description: "Keep your photos, files, and more safe and accessible.",
    color: "#3B82F6",
    slug: "icloud"
  },
  {
    id: "apple-fitness",
    name: "Apple Fitness+",
    description: "Work out at home or anywhere with studio-style training.",
    color: "#B8FA39",
    slug: "apple-fitness"
  },
  {
    id: "apple-news",
    name: "Apple News+",
    description: "Read the world's best journalism in one app.",
    color: "#EC1E29",
    slug: "apple-news"
  }
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background">
      <NavigationHeader />
      
      <div className="pt-[44px]">
        {/* Hero Section */}
        <section className="bg-[#000000] text-white py-24 md:py-32">
          <div className="container mx-auto px-6 text-center">
            <h1 className="hero-headline mb-6">
              Services that make your devices even more amazing.
            </h1>
            <p className="sub-headline text-[#f5f5f7] max-w-3xl mx-auto">
              Entertainment, storage, and more — all designed to work seamlessly with your devices.
            </p>
          </div>
        </section>

        {/* Apple One Section */}
        <section className="bg-[#f5f5f7] py-20 md:py-28">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-5xl md:text-6xl font-semibold text-[#1d1d1f] mb-6">
              Apple One
            </h2>
            <p className="body-large text-[#1d1d1f] mb-8 max-w-2xl mx-auto">
              Bundle up to six Apple services. And enjoy more for less.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/services/apple-one"
                className="inline-block bg-[#0071e3] text-white px-6 py-3 rounded-full button-text hover:bg-[#0077ed] transition-colors"
              >
                Learn more
              </Link>
              <Link
                href="/services/apple-one"
                className="inline-block border border-[#0071e3] text-[#0071e3] px-6 py-3 rounded-full button-text hover:bg-[#0071e3] hover:bg-opacity-5 transition-colors"
              >
                Try it free
              </Link>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="bg-white py-20 md:py-28">
          <div className="container mx-auto px-6">
            <h2 className="section-headline text-[#1d1d1f] text-center mb-16">
              All Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {services.map((service) => (
                <Link
                  key={service.id}
                  href={`/services/${service.slug}`}
                  className="group"
                >
                  <div className="bg-[#f5f5f7] rounded-[18px] p-8 h-[400px] flex flex-col justify-between hover:shadow-lg transition-shadow">
                    <div>
                      <div 
                        className="w-16 h-16 rounded-2xl mb-6 flex items-center justify-center text-white text-2xl font-semibold"
                        style={{ backgroundColor: service.color }}
                      >
                        {service.name.charAt(0)}
                      </div>
                      <h3 className="text-3xl font-semibold text-[#1d1d1f] mb-4">
                        {service.name}
                      </h3>
                      <p className="body-large text-[#6e6e73]">
                        {service.description}
                      </p>
                    </div>
                    <div className="flex items-center text-[#0071e3] font-medium group-hover:underline">
                      Learn more
                      <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-[#000000] text-white py-20 md:py-28">
          <div className="container mx-auto px-6 text-center">
            <h2 className="section-headline mb-6">
              Ready to get started?
            </h2>
            <p className="body-large text-[#f5f5f7] mb-8 max-w-2xl mx-auto">
              Choose the services that are right for you and start enjoying them today.
            </p>
            <Link
              href="#"
              className="inline-block bg-[#0071e3] text-white px-6 py-3 rounded-full button-text hover:bg-[#0077ed] transition-colors"
            >
              Explore all services
            </Link>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
