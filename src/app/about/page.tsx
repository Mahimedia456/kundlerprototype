import NavigationHeader from "@/components/sections/home/navigation-header";
import Footer from "@/components/sections/home/FooterKundler";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <NavigationHeader />
      
      <div className="pt-[44px]">
        {/* Hero Section */}
        <section className="bg-[#000000] text-white py-24 md:py-32">
          <div className="container mx-auto px-6 text-center">
            <h1 className="hero-headline mb-6">
              Our mission is to bring the best user experience to customers through innovative hardware, software, and services.
            </h1>
            <p className="sub-headline text-[#f5f5f7] max-w-3xl mx-auto">
              We believe technology should empower people to do amazing things.
            </p>
          </div>
        </section>

        {/* Values Section */}
        <section className="bg-[#f5f5f7] py-20 md:py-28">
          <div className="container mx-auto px-6">
            <h2 className="section-headline text-[#1d1d1f] text-center mb-16">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
              <div className="text-center">
                <div className="w-16 h-16 bg-[#0071e3] rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-[#1d1d1f] mb-4">Innovation</h3>
                <p className="body-medium text-[#6e6e73]">
                  We're constantly pushing boundaries to create products that enrich people's lives.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-[#0071e3] rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-[#1d1d1f] mb-4">Environment</h3>
                <p className="body-medium text-[#6e6e73]">
                  We're committed to leaving the world better than we found it.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-[#0071e3] rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-[#1d1d1f] mb-4">Inclusion</h3>
                <p className="body-medium text-[#6e6e73]">
                  We believe diverse perspectives make us stronger and our products better.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Leadership Section */}
        <section className="bg-white py-20 md:py-28">
          <div className="container mx-auto px-6">
            <h2 className="section-headline text-[#1d1d1f] text-center mb-16">
              Leadership
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                { name: "CEO", title: "Chief Executive Officer" },
                { name: "COO", title: "Chief Operating Officer" },
                { name: "CFO", title: "Chief Financial Officer" },
              ].map((leader, index) => (
                <div key={index} className="text-center">
                  <div className="w-32 h-32 bg-[#e8e8ed] rounded-full mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold text-[#1d1d1f] mb-1">{leader.name}</h3>
                  <p className="body-medium text-[#6e6e73]">{leader.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-[#000000] text-white py-20 md:py-28">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-6xl mx-auto text-center">
              <div>
                <div className="text-5xl md:text-6xl font-semibold mb-2">2B+</div>
                <p className="body-medium text-[#f5f5f7]">Active devices worldwide</p>
              </div>
              <div>
                <div className="text-5xl md:text-6xl font-semibold mb-2">150+</div>
                <p className="body-medium text-[#f5f5f7]">Countries and regions</p>
              </div>
              <div>
                <div className="text-5xl md:text-6xl font-semibold mb-2">100%</div>
                <p className="body-medium text-[#f5f5f7]">Carbon neutral</p>
              </div>
              <div>
                <div className="text-5xl md:text-6xl font-semibold mb-2">100K+</div>
                <p className="body-medium text-[#f5f5f7]">Employees worldwide</p>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
