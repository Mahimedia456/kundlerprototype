import NavigationHeader from "@/components/sections/home/navigation-header";
import Footer from "@/components/sections/home/FooterKundler";
import Link from "next/link";

const blogPosts = [
  {
    id: 1,
    slug: "introducing-next-generation-products",
    title: "Introducing our next generation of products",
    excerpt: "Discover the latest innovations that are shaping the future of technology and redefining what's possible.",
    date: "March 15, 2024",
    category: "Product News",
    image: null
  },
  {
    id: 2,
    slug: "innovation-in-design",
    title: "Innovation in design: Our creative process",
    excerpt: "Take a behind-the-scenes look at how our design team creates products that are both beautiful and functional.",
    date: "March 10, 2024",
    category: "Design",
    image: null
  },
  {
    id: 3,
    slug: "sustainability-commitment",
    title: "Our commitment to sustainability",
    excerpt: "Learn about our environmental initiatives and how we're working towards a carbon-neutral future.",
    date: "March 5, 2024",
    category: "Environment",
    image: null
  },
  {
    id: 4,
    slug: "privacy-matters",
    title: "Why privacy matters now more than ever",
    excerpt: "Exploring our approach to privacy and how we're protecting user data in an increasingly connected world.",
    date: "February 28, 2024",
    category: "Privacy",
    image: null
  },
  {
    id: 5,
    slug: "accessibility-for-all",
    title: "Building technology that's accessible to everyone",
    excerpt: "How we're making our products more accessible and inclusive for users of all abilities.",
    date: "February 20, 2024",
    category: "Accessibility",
    image: null
  },
  {
    id: 6,
    slug: "developer-tools-update",
    title: "New developer tools for building amazing apps",
    excerpt: "Announcing powerful new tools and frameworks to help developers create better apps faster.",
    date: "February 15, 2024",
    category: "Developers",
    image: null
  }
];

export default function BlogsPage() {
  return (
    <main className="min-h-screen bg-background">
      <NavigationHeader />
      
      <div className="pt-[44px]">
        {/* Hero Section - MacBook Pro Style */}
        <section className="relative bg-[#000000] text-white min-h-[692px] flex items-center justify-center overflow-hidden">
          <div className="container mx-auto px-6 text-center relative z-10">
            <h1 className="hero-headline mb-6">
              Stories and insights.
            </h1>
            <p className="sub-headline text-[#f5f5f7] max-w-3xl mx-auto mb-8">
              Discover the latest news, updates, and stories that shape the future.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#latest"
                className="inline-block bg-[#0071e3] text-white px-6 py-3 rounded-full button-text hover:bg-[#0077ed] transition-colors"
              >
                Explore stories
              </a>
              <a
                href="#newsletter"
                className="inline-block border border-[#0071e3] text-[#0071e3] px-6 py-3 rounded-full button-text hover:bg-[#0071e3] hover:bg-opacity-10 transition-colors"
              >
                Subscribe
              </a>
            </div>
          </div>
          {/* Gradient overlay for depth */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40 pointer-events-none" />
        </section>

        {/* Featured Post - Full Bleed */}
        <section className="relative bg-white overflow-hidden">
          <div className="container mx-auto px-6 py-20 md:py-28">
            <h2 className="section-headline text-[#1d1d1f] mb-12 text-center">
              Featured Story
            </h2>
            <Link href={`/blogs/${blogPosts[0].slug}`} className="group block max-w-6xl mx-auto">
              <div className="relative rounded-[18px] overflow-hidden bg-gradient-to-br from-[#0071e3] to-[#00c7be] h-[500px] flex items-center justify-center mb-8">
                <div className="text-white text-7xl font-semibold opacity-20">Featured</div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="body-small text-white font-semibold bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                      {blogPosts[0].category}
                    </span>
                    <span className="body-small text-white/80">{blogPosts[0].date}</span>
                  </div>
                  <h3 className="text-4xl md:text-5xl font-semibold text-white mb-4 group-hover:text-white/90 transition-colors">
                    {blogPosts[0].title}
                  </h3>
                  <p className="body-large text-white/90 max-w-3xl">
                    {blogPosts[0].excerpt}
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* Latest Stories - Grid Section */}
        <section id="latest" className="bg-[#f5f5f7]">
          <div className="container mx-auto px-6 py-20 md:py-28">
            <h2 className="section-headline text-[#1d1d1f] mb-12">
              Latest stories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl mx-auto">
              {blogPosts.slice(1, 5).map((post) => (
                <Link
                  key={post.id}
                  href={`/blogs/${post.slug}`}
                  className="group"
                >
                  <div className="bg-white rounded-[18px] overflow-hidden hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                    <div className="relative h-[320px] bg-gradient-to-br from-[#1d1d1f] via-[#2d2d2d] to-[#1d1d1f] flex items-center justify-center overflow-hidden">
                      <div className="text-white/10 text-8xl font-bold absolute">
                        {post.category.charAt(0)}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </div>
                    <div className="p-8 flex-1 flex flex-col">
                      <div className="flex items-center gap-4 mb-4">
                        <span className="body-small text-[#0071e3] font-semibold">{post.category}</span>
                        <span className="body-small text-[#6e6e73]">{post.date}</span>
                      </div>
                      <h3 className="text-3xl font-semibold text-[#1d1d1f] mb-4 group-hover:text-[#0071e3] transition-colors">
                        {post.title}
                      </h3>
                      <p className="body-large text-[#6e6e73] flex-1 mb-6">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center text-[#0071e3] font-semibold group-hover:underline">
                        Read the story
                        <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* More Stories - Compact Grid */}
        <section className="bg-white">
          <div className="container mx-auto px-6 py-20 md:py-28">
            <h2 className="section-headline text-[#1d1d1f] mb-12">
              More to explore
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {blogPosts.slice(5).map((post) => (
                <Link
                  key={post.id}
                  href={`/blogs/${post.slug}`}
                  className="group"
                >
                  <div className="bg-[#f5f5f7] rounded-[18px] overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
                    <div className="h-[200px] bg-gradient-to-br from-[#e8e8ed] to-[#d2d2d7] flex items-center justify-center">
                      <div className="text-[#6e6e73] text-5xl font-semibold opacity-20">
                        {post.category.charAt(0)}
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="body-small text-[#0071e3] font-semibold">{post.category}</span>
                        <span className="body-small text-[#6e6e73]">{post.date}</span>
                      </div>
                      <h3 className="text-xl font-semibold text-[#1d1d1f] mb-3 group-hover:text-[#0071e3] transition-colors">
                        {post.title}
                      </h3>
                      <div className="flex items-center text-[#0071e3] font-medium mt-auto group-hover:underline">
                        Read more
                        <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section - Dark Hero Style */}
        <section id="newsletter" className="bg-[#000000] text-white">
          <div className="container mx-auto px-6 py-20 md:py-32 text-center">
            <h2 className="hero-headline mb-6">
              Get the latest stories.
            </h2>
            <p className="sub-headline text-[#f5f5f7] mb-12 max-w-3xl mx-auto">
              Subscribe to our newsletter and never miss an update.
            </p>
            <div className="max-w-xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-6 py-4 rounded-full body-large text-[#1d1d1f] bg-white focus:outline-none focus:ring-2 focus:ring-[#0071e3]"
                />
                <button className="bg-[#0071e3] text-white px-8 py-4 rounded-full button-text font-semibold hover:bg-[#0077ed] transition-colors whitespace-nowrap">
                  Subscribe
                </button>
              </div>
              <p className="body-small text-[#6e6e73] mt-4">
                By subscribing, you agree to our privacy policy.
              </p>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}