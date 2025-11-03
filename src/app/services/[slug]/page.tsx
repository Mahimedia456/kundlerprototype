import NavigationHeader from "@/components/sections/home/navigation-header";
import Footer from "@/components/sections/home/FooterKundler";
import Link from "next/link";
import { notFound } from "next/navigation";

// Service data
const servicesData: Record<string, {
  name: string;
  tagline: string;
  description: string;
  price: string;
  features: string[];
  color: string;
  gradient: string;
}> = {
  "apple-music": {
    name: "Apple Music",
    tagline: "Over 100 million songs.",
    description: "Stream millions of songs ad-free. Download your favorite tracks. Listen across all your devices. Get personalized recommendations. And enjoy exclusive shows and live radio.",
    price: "$10.99/month after free trial",
    features: [
      "Over 100 million songs in our catalog",
      "Listen ad-free with unlimited skips",
      "Download to listen offline",
      "Hear sound all around with spatial audio",
      "Get personalized recommendations",
      "Live and on-demand radio stations"
    ],
    color: "#FA2D48",
    gradient: "linear-gradient(135deg, #FA2D48 0%, #FF6B8A 100%)"
  },
  "apple-tv-plus": {
    name: "Apple TV+",
    tagline: "Stream award-winning Apple Originals.",
    description: "Watch Apple Originals from Apple TV+ on the Apple TV app. Enjoy all your favorite shows and movies from all your streaming services. It's never been easier to watch what you love.",
    price: "$9.99/month after free trial",
    features: [
      "Award-winning series and films",
      "New originals added every month",
      "Watch on all your screens",
      "4K HDR and Dolby Atmos",
      "Share with up to 5 others",
      "Download to watch offline"
    ],
    color: "#000000",
    gradient: "linear-gradient(135deg, #000000 0%, #1a1a1a 100%)"
  },
  "apple-arcade": {
    name: "Apple Arcade",
    tagline: "Over 200 incredibly fun games.",
    description: "One subscription. A world of games. Play the latest Apple Arcade releases and a massive back catalog. Enjoy unlimited access to over 200 incredibly fun games. No ads. No in-app purchases.",
    price: "$6.99/month after free trial",
    features: [
      "Over 200 games to explore",
      "New games added regularly",
      "No ads or in-app purchases",
      "Play online or offline",
      "Share with up to 5 family members",
      "Play across iPhone, iPad, Mac, and Apple TV"
    ],
    color: "#FA6418",
    gradient: "linear-gradient(135deg, #FA6418 0%, #FF8F4D 100%)"
  },
  "icloud": {
    name: "iCloud+",
    tagline: "Keep everything safe and accessible.",
    description: "iCloud+ includes everything in iCloud with premium features like iCloud Private Relay, Hide My Email, HomeKit Secure Video support, and more. Your photos, files, notes, and more stay up to date across all your devices.",
    price: "From $0.99/month",
    features: [
      "50GB, 200GB, or 2TB of cloud storage",
      "iCloud Private Relay for Safari",
      "Hide My Email",
      "Custom email domain",
      "HomeKit Secure Video support",
      "Share with your family"
    ],
    color: "#3B82F6",
    gradient: "linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)"
  },
  "apple-fitness": {
    name: "Apple Fitness+",
    tagline: "Work out your way.",
    description: "Get motivated to move with studio-style workouts, personalized guided meditation, and more. All in one app. All in one place. All you need is your iPhone or Apple Watch to get started.",
    price: "$9.99/month after free trial",
    features: [
      "New workouts added every week",
      "12 different workout types",
      "Guided meditation sessions",
      "Time to Walk and Time to Run",
      "Works with Apple Watch",
      "Share with up to 5 family members"
    ],
    color: "#B8FA39",
    gradient: "linear-gradient(135deg, #B8FA39 0%, #D4FF6B 100%)"
  },
  "apple-news": {
    name: "Apple News+",
    tagline: "Read the world's best journalism.",
    description: "Apple News+ gives you access to hundreds of magazines and leading newspapers. Stay informed with trusted reporting. Enjoy beautifully formatted stories that look great on every device.",
    price: "$12.99/month after free trial",
    features: [
      "Hundreds of magazines",
      "Leading newspapers",
      "Audio stories for listening on the go",
      "Expert curation and recommendations",
      "Download issues to read offline",
      "Share with up to 5 family members"
    ],
    color: "#EC1E29",
    gradient: "linear-gradient(135deg, #EC1E29 0%, #FF4757 100%)"
  },
  "apple-one": {
    name: "Apple One",
    tagline: "Bundle up to six Apple services.",
    description: "Apple One bundles up to six Apple services into one easy subscription. So you can enjoy more for less. All your favorite Apple services in one simple subscription. Individual, Family, and Premier plans available.",
    price: "From $19.95/month",
    features: [
      "Individual: Music, TV+, Arcade, iCloud+ 50GB",
      "Family: Music, TV+, Arcade, iCloud+ 200GB",
      "Premier: Music, TV+, Arcade, News+, Fitness+, iCloud+ 2TB",
      "Share with up to 5 family members",
      "One monthly bill",
      "Save over 25% compared to separate subscriptions"
    ],
    color: "#0071e3",
    gradient: "linear-gradient(135deg, #0071e3 0%, #0077ed 100%)"
  }
};

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = servicesData[slug];

  if (!service) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background">
      <NavigationHeader />
      
      <div className="pt-[44px]">
        {/* Hero Section - MacBook Pro Style */}
        <section className="relative min-h-[calc(100vh-44px)] flex items-center justify-center overflow-hidden bg-black text-white">
          <div 
            className="absolute inset-0 opacity-90"
            style={{ background: service.gradient }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40" />
          
          <div className="container relative z-10 text-center px-6 py-20">
            <h1 className="text-6xl md:text-8xl font-semibold mb-6 tracking-tight">
              {service.name}
            </h1>
            <p className="text-2xl md:text-4xl font-normal text-white/90 mb-8 max-w-4xl mx-auto">
              {service.tagline}
            </p>
            <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto">
              {service.description}
            </p>
            
            <div className="flex flex-wrap justify-center gap-6 mb-8">
              <Link
                href="#"
                className="inline-block bg-white text-black px-8 py-4 rounded-full text-lg font-medium hover:bg-white/90 transition-all hover:scale-105"
              >
                Try it free
              </Link>
              <Link
                href="#"
                className="inline-block border-2 border-white text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-white hover:text-black transition-all"
              >
                Learn more
              </Link>
            </div>
            
            <p className="text-base text-white/70">
              {service.price}
            </p>
          </div>

          {/* Decorative gradient orbs */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20 bg-white" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-20 bg-white" />
        </section>

        {/* Feature Highlight 1 - Light Section */}
        <section className="bg-white py-28 md:py-40">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto text-center">
              <h2 className="text-5xl md:text-7xl font-semibold text-[#1d1d1f] mb-8 tracking-tight">
                Everything you need.<br />All in one place.
              </h2>
              <p className="text-xl md:text-2xl text-[#6e6e73] leading-relaxed max-w-3xl mx-auto">
                Experience a world of possibilities with features designed to enhance every moment of your digital life.
              </p>
            </div>
          </div>
        </section>

        {/* Features Grid - Dark Section */}
        <section className="bg-black text-white py-28 md:py-40">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl md:text-6xl font-semibold text-center mb-20 tracking-tight">
              Powerful features
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {service.features.map((feature, index) => (
                <div 
                  key={index} 
                  className="group relative overflow-hidden rounded-3xl p-12 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-500 hover:scale-[1.02]"
                >
                  <div 
                    className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-30 transition-opacity duration-500 group-hover:opacity-50"
                    style={{ backgroundColor: service.color }}
                  />
                  
                  <div className="relative z-10">
                    <div 
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-br from-white/20 to-white/10"
                      style={{ 
                        boxShadow: `0 0 40px ${service.color}40`
                      }}
                    >
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    
                    <p className="text-xl md:text-2xl font-medium leading-tight">
                      {feature}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section - Light */}
        <section className="bg-[#f5f5f7] py-28 md:py-40">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                <div className="text-center">
                  <div 
                    className="text-6xl md:text-8xl font-semibold mb-4"
                    style={{ color: service.color }}
                  >
                    100M+
                  </div>
                  <p className="text-xl text-[#6e6e73]">
                    Active users worldwide
                  </p>
                </div>
                
                <div className="text-center">
                  <div 
                    className="text-6xl md:text-8xl font-semibold mb-4"
                    style={{ color: service.color }}
                  >
                    4.8★
                  </div>
                  <p className="text-xl text-[#6e6e73]">
                    Average rating
                  </p>
                </div>
                
                <div className="text-center">
                  <div 
                    className="text-6xl md:text-8xl font-semibold mb-4"
                    style={{ color: service.color }}
                  >
                    24/7
                  </div>
                  <p className="text-xl text-[#6e6e73]">
                    Support available
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose - Dark Hero */}
        <section 
          className="relative py-28 md:py-40 text-white overflow-hidden"
          style={{ background: service.gradient }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
          
          <div className="container relative z-10 mx-auto px-6 text-center">
            <h2 className="text-5xl md:text-7xl font-semibold mb-8 tracking-tight">
              Why you'll love it
            </h2>
            <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto leading-relaxed">
              Designed with you in mind. Built with the latest technology. 
              Experience seamless integration across all your Apple devices.
            </p>
          </div>

          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.3),transparent_50%)]" />
            <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_50%,rgba(255,255,255,0.3),transparent_50%)]" />
          </div>
        </section>

        {/* Pricing CTA - Light */}
        <section className="bg-white py-28 md:py-40">
          <div className="container mx-auto px-6 text-center">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-5xl md:text-7xl font-semibold text-[#1d1d1f] mb-8 tracking-tight">
                Get started today.
              </h2>
              <p className="text-xl md:text-2xl text-[#6e6e73] mb-6">
                {service.price}
              </p>
              <p className="text-lg text-[#86868b] mb-12">
                Cancel anytime. Terms and conditions apply.
              </p>
              
              <div className="flex flex-wrap justify-center gap-6">
                <Link
                  href="#"
                  className="inline-block bg-[#0071e3] text-white px-10 py-5 rounded-full text-xl font-medium hover:bg-[#0077ed] transition-all hover:scale-105 shadow-lg"
                >
                  Start free trial
                </Link>
                <Link
                  href="#"
                  className="inline-block border-2 border-[#0071e3] text-[#0071e3] px-10 py-5 rounded-full text-xl font-medium hover:bg-[#0071e3]/5 transition-all"
                >
                  View plans
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Compatibility - Dark */}
        <section className="bg-black text-white py-28 md:py-40">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto text-center">
              <h2 className="text-4xl md:text-6xl font-semibold mb-12 tracking-tight">
                Works seamlessly across<br />all your devices
              </h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mt-16">
                {['iPhone', 'iPad', 'Mac', 'Apple Watch'].map((device) => (
                  <div key={device} className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                      <div className="w-12 h-12 rounded-xl bg-white/20" />
                    </div>
                    <p className="text-lg text-white/90">{device}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Explore More Services */}
        <section className="bg-[#f5f5f7] py-28 md:py-40">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-semibold text-[#1d1d1f] mb-6 tracking-tight">
                Explore more services
              </h2>
              <p className="text-xl text-[#6e6e73] mb-8">
                Discover the full range of Apple services
              </p>
              <Link 
                href="/services"
                className="inline-flex items-center text-[#0071e3] text-xl hover:underline"
              >
                View all services
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}

// Generate static params for all services
export async function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({
    slug,
  }));
}