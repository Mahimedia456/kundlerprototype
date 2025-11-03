import NavigationHeader from "@/components/sections/home/navigation-header";
import Footer from "@/components/sections/home/FooterKundler";
import Link from "next/link";
import { notFound } from "next/navigation";

// Blog post data
const blogPostsData: Record<string, {
  title: string;
  excerpt: string;
  date: string;
  category: string;
  author: string;
  content: {
    type: "paragraph" | "heading" | "quote";
    text: string;
  }[];
}> = {
  "introducing-next-generation-products": {
    title: "Introducing our next generation of products",
    excerpt: "Discover the latest innovations that are shaping the future of technology and redefining what's possible.",
    date: "March 15, 2024",
    category: "Product News",
    author: "Product Team",
    content: [
      {
        type: "paragraph",
        text: "Today marks a significant milestone in our journey as we introduce our next generation of products. These innovations represent years of research, development, and dedication to creating technology that enriches people's lives."
      },
      {
        type: "heading",
        text: "Pushing the boundaries"
      },
      {
        type: "paragraph",
        text: "Our engineering teams have worked tirelessly to push the boundaries of what's possible. From advanced processors that deliver unprecedented performance to displays that bring content to life with stunning clarity, every detail has been carefully crafted."
      },
      {
        type: "paragraph",
        text: "The new lineup features improvements across every category. Performance has been enhanced significantly, battery life has been extended, and new features have been added based on extensive user feedback."
      },
      {
        type: "quote",
        text: "We're not just building products; we're creating experiences that empower people to do their best work and live their best lives."
      },
      {
        type: "heading",
        text: "Design philosophy"
      },
      {
        type: "paragraph",
        text: "Our design philosophy remains constant: create products that are beautiful, intuitive, and built to last. Every curve, every material choice, and every interaction has been thoughtfully considered to deliver an experience that feels natural and effortless."
      },
      {
        type: "paragraph",
        text: "The new products maintain our commitment to sustainability, using recycled materials wherever possible and designed for longevity. We believe great products should be both environmentally responsible and exceptionally well-made."
      },
      {
        type: "heading",
        text: "Looking ahead"
      },
      {
        type: "paragraph",
        text: "This launch is just the beginning. We're excited about what's coming next and remain committed to innovation that makes a difference in people's lives. Stay tuned for more updates as we continue to push technology forward."
      }
    ]
  },
  "innovation-in-design": {
    title: "Innovation in design: Our creative process",
    excerpt: "Take a behind-the-scenes look at how our design team creates products that are both beautiful and functional.",
    date: "March 10, 2024",
    category: "Design",
    author: "Design Team",
    content: [
      {
        type: "paragraph",
        text: "Design is at the heart of everything we create. It's not just about how something looks—it's about how it works, how it feels, and how it improves people's lives. Our design process is a careful balance of art and science, creativity and engineering."
      },
      {
        type: "heading",
        text: "Starting with purpose"
      },
      {
        type: "paragraph",
        text: "Every project begins with a simple question: What problem are we solving? We spend countless hours researching, observing, and understanding how people interact with technology. This research informs every decision we make."
      },
      {
        type: "paragraph",
        text: "Our designers work closely with engineers from day one. This collaboration ensures that our ambitious ideas are grounded in technical reality, and that engineering constraints inspire creative solutions rather than limit them."
      },
      {
        type: "quote",
        text: "Great design is invisible. It just works."
      },
      {
        type: "heading",
        text: "Attention to detail"
      },
      {
        type: "paragraph",
        text: "We obsess over the smallest details because we believe they matter. The weight of a device, the sound of a button click, the smoothness of a gesture—these micro-interactions add up to create an experience that feels polished and premium."
      },
      {
        type: "paragraph",
        text: "Materials are chosen not just for their aesthetic qualities but for how they age, how they feel, and their environmental impact. We test extensively to ensure durability and longevity."
      },
      {
        type: "heading",
        text: "Iterating endlessly"
      },
      {
        type: "paragraph",
        text: "Our process involves countless iterations. We build prototypes, test them, gather feedback, and refine. This cycle repeats until we achieve something that meets our exacting standards. It's time-consuming, but it's the only way to create products we're truly proud of."
      }
    ]
  },
  "sustainability-commitment": {
    title: "Our commitment to sustainability",
    excerpt: "Learn about our environmental initiatives and how we're working towards a carbon-neutral future.",
    date: "March 5, 2024",
    category: "Environment",
    author: "Environmental Team",
    content: [
      {
        type: "paragraph",
        text: "Climate change is one of the most pressing challenges of our time, and we believe technology companies have a responsibility to lead by example. Our commitment to sustainability goes beyond words—it's embedded in every aspect of our business."
      },
      {
        type: "heading",
        text: "Carbon neutral operations"
      },
      {
        type: "paragraph",
        text: "We're proud to announce that all our corporate operations are now carbon neutral. This includes our offices, retail stores, and data centers. We've achieved this through a combination of renewable energy, energy efficiency improvements, and high-quality carbon removal projects."
      },
      {
        type: "paragraph",
        text: "But we're not stopping there. Our goal is to make every product carbon neutral by 2030, including the entire supply chain and product lifecycle."
      },
      {
        type: "quote",
        text: "We don't just want to be carbon neutral—we want to leave the world better than we found it."
      },
      {
        type: "heading",
        text: "Recycled materials"
      },
      {
        type: "paragraph",
        text: "Our products increasingly use recycled and renewable materials. From recycled aluminum in our enclosures to recycled rare earth elements in our magnets, we're constantly finding ways to reduce our reliance on mined materials."
      },
      {
        type: "paragraph",
        text: "We've also introduced innovative recycling programs that make it easy for customers to return old devices for responsible recycling or refurbishment."
      },
      {
        type: "heading",
        text: "Looking forward"
      },
      {
        type: "paragraph",
        text: "Sustainability is a journey, not a destination. We're investing in new technologies, partnering with suppliers on clean energy, and constantly seeking new ways to minimize our environmental impact. Together, we can build a better future."
      }
    ]
  },
  "privacy-matters": {
    title: "Why privacy matters now more than ever",
    excerpt: "Exploring our approach to privacy and how we're protecting user data in an increasingly connected world.",
    date: "February 28, 2024",
    category: "Privacy",
    author: "Privacy Team",
    content: [
      {
        type: "paragraph",
        text: "In an age where data is often called the new oil, we believe privacy is a fundamental human right. Your personal information belongs to you, and we've designed our products and services with this principle at their core."
      },
      {
        type: "heading",
        text: "Privacy by design"
      },
      {
        type: "paragraph",
        text: "Privacy isn't an afterthought—it's built into everything we create from the ground up. We collect only the data we need, and we're transparent about how it's used. Whenever possible, data processing happens on your device, not on our servers."
      },
      {
        type: "paragraph",
        text: "Features like on-device processing, end-to-end encryption, and intelligent tracking prevention are just a few examples of how we're protecting your privacy without compromising functionality."
      },
      {
        type: "quote",
        text: "Privacy is a fundamental right. Not a luxury."
      },
      {
        type: "heading",
        text: "Transparency and control"
      },
      {
        type: "paragraph",
        text: "We believe you should have complete control over your data. That's why we provide clear, easy-to-understand privacy settings and give you the tools to manage your information. You can see what data we have, download it, or delete it at any time."
      },
      {
        type: "heading",
        text: "Setting industry standards"
      },
      {
        type: "paragraph",
        text: "We're working to raise privacy standards across the industry. By advocating for stronger privacy regulations and developing new privacy-preserving technologies, we're helping create a future where privacy is the default, not the exception."
      }
    ]
  },
  "accessibility-for-all": {
    title: "Building technology that's accessible to everyone",
    excerpt: "How we're making our products more accessible and inclusive for users of all abilities.",
    date: "February 20, 2024",
    category: "Accessibility",
    author: "Accessibility Team",
    content: [
      {
        type: "paragraph",
        text: "Technology should be accessible to everyone, regardless of their abilities. We're committed to creating products that can be used by people with diverse needs, from vision and hearing to mobility and cognitive differences."
      },
      {
        type: "heading",
        text: "Built-in accessibility"
      },
      {
        type: "paragraph",
        text: "Accessibility features are built into our products from day one, not added as afterthoughts. Features like VoiceOver, Switch Control, and Live Captions are powerful tools that make our devices accessible to millions of people worldwide."
      },
      {
        type: "paragraph",
        text: "We work closely with accessibility advocates and users to understand their needs and continuously improve our features. Their feedback is invaluable in shaping products that truly serve everyone."
      },
      {
        type: "quote",
        text: "The most powerful technology is the technology that everyone can use."
      },
      {
        type: "heading",
        text: "Innovation for inclusion"
      },
      {
        type: "paragraph",
        text: "Many of our accessibility innovations have become features that everyone enjoys. Voice control, for example, was initially designed for people with mobility limitations but is now used by millions for convenience."
      },
      {
        type: "heading",
        text: "Empowering developers"
      },
      {
        type: "paragraph",
        text: "We provide developers with tools and guidelines to create accessible apps. By making accessibility easy to implement, we're ensuring that the entire ecosystem of apps works for everyone."
      }
    ]
  },
  "developer-tools-update": {
    title: "New developer tools for building amazing apps",
    excerpt: "Announcing powerful new tools and frameworks to help developers create better apps faster.",
    date: "February 15, 2024",
    category: "Developers",
    author: "Developer Relations",
    content: [
      {
        type: "paragraph",
        text: "We're excited to announce a major update to our developer tools. These new features and frameworks will help you build better apps faster, with improved performance and enhanced user experiences."
      },
      {
        type: "heading",
        text: "Enhanced frameworks"
      },
      {
        type: "paragraph",
        text: "Our updated frameworks provide more powerful APIs and better integration across platforms. Whether you're building for mobile, desktop, or web, you'll find tools that streamline development and improve app quality."
      },
      {
        type: "paragraph",
        text: "New declarative APIs make it easier to create beautiful, responsive interfaces with less code. Advanced features like async/await patterns and modern concurrency tools help you write more efficient, maintainable code."
      },
      {
        type: "quote",
        text: "Great tools enable great creativity."
      },
      {
        type: "heading",
        text: "Performance optimization"
      },
      {
        type: "paragraph",
        text: "We've added new profiling and debugging tools that make it easier to identify and fix performance issues. Real-time metrics and detailed analytics help you understand exactly how your app performs in the real world."
      },
      {
        type: "heading",
        text: "Community and support"
      },
      {
        type: "paragraph",
        text: "We're expanding our developer resources with new documentation, sample code, and tutorials. Our community forums and support channels are here to help you succeed at every stage of development."
      }
    ]
  }
};

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = blogPostsData[slug];

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background">
      <NavigationHeader />
      
      <div className="pt-[44px]">
        {/* Hero Section */}
        <section className="bg-[#000000] text-white py-24 md:py-32">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-4 mb-6">
                <span className="body-medium text-[#0071e3] font-semibold">{post.category}</span>
                <span className="body-medium text-[#f5f5f7]">{post.date}</span>
              </div>
              <h1 className="hero-headline mb-6">
                {post.title}
              </h1>
              <p className="sub-headline text-[#f5f5f7]">
                {post.excerpt}
              </p>
              <div className="mt-8 flex items-center">
                <div className="w-12 h-12 bg-[#f5f5f7] rounded-full mr-4"></div>
                <div>
                  <p className="body-medium font-semibold">{post.author}</p>
                  <p className="body-small text-[#f5f5f7]">Author</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="bg-white py-20 md:py-28">
          <div className="container mx-auto px-6">
            <article className="max-w-3xl mx-auto">
              {post.content.map((block, index) => {
                if (block.type === "heading") {
                  return (
                    <h2 key={index} className="text-3xl md:text-4xl font-semibold text-[#1d1d1f] mt-12 mb-6">
                      {block.text}
                    </h2>
                  );
                }
                if (block.type === "quote") {
                  return (
                    <blockquote key={index} className="border-l-4 border-[#0071e3] pl-6 my-12">
                      <p className="text-2xl md:text-3xl font-medium text-[#1d1d1f] italic">
                        {block.text}
                      </p>
                    </blockquote>
                  );
                }
                return (
                  <p key={index} className="body-large text-[#1d1d1f] mb-6 leading-relaxed">
                    {block.text}
                  </p>
                );
              })}
            </article>
          </div>
        </section>

        {/* Related Posts */}
        <section className="bg-[#f5f5f7] py-20 md:py-28">
          <div className="container mx-auto px-6">
            <h2 className="section-headline text-[#1d1d1f] text-center mb-16">
              More stories
            </h2>
            <div className="text-center">
              <Link 
                href="/blogs"
                className="inline-block bg-[#0071e3] text-white px-6 py-3 rounded-full button-text hover:bg-[#0077ed] transition-colors"
              >
                View all stories
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}

// Generate static params for all blog posts
export async function generateStaticParams() {
  return Object.keys(blogPostsData).map((slug) => ({
    slug,
  }));
}
