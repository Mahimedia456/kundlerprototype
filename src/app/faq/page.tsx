import NavigationHeader from "@/components/sections/home/navigation-header";
import Footer from "@/components/sections/home/FooterKundler";

const faqs = [
  {
    category: "General",
    questions: [
      {
        question: "What services do you offer?",
        answer: "We offer a comprehensive suite of services including Apple Music, Apple TV+, Apple Arcade, iCloud+, Apple Fitness+, and Apple News+. Each service is designed to seamlessly integrate with your Apple devices."
      },
      {
        question: "How do I get started?",
        answer: "Simply choose the service you're interested in and sign up. Most services offer a free trial period so you can experience them before committing to a subscription."
      },
      {
        question: "Can I use services on multiple devices?",
        answer: "Yes, all our services work across your Apple devices including iPhone, iPad, Mac, Apple Watch, and Apple TV. Your content and preferences sync automatically."
      }
    ]
  },
  {
    category: "Subscriptions & Billing",
    questions: [
      {
        question: "How do subscriptions work?",
        answer: "Our subscriptions are billed monthly or annually depending on your choice. You can manage your subscriptions at any time through your account settings."
      },
      {
        question: "Can I cancel my subscription?",
        answer: "Yes, you can cancel your subscription at any time. You'll continue to have access until the end of your current billing period."
      },
      {
        question: "What payment methods do you accept?",
        answer: "We accept all major credit cards, Apple Pay, and in some regions, carrier billing. Payment is processed securely through your Apple ID."
      }
    ]
  },
  {
    category: "Technical Support",
    questions: [
      {
        question: "What if I have technical issues?",
        answer: "Our support team is available 24/7 to help you. You can reach us through the support page, by phone, or through live chat."
      },
      {
        question: "Which devices are compatible?",
        answer: "Our services work on iPhone, iPad, Mac, Apple Watch, Apple TV, and many are also available on the web. Some services are also available on select smart TVs and streaming devices."
      },
      {
        question: "How do I update my account information?",
        answer: "You can update your account information, including payment methods and personal details, through your Apple ID account settings."
      }
    ]
  }
];

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-background">
      <NavigationHeader />
      
      <div className="pt-[44px]">
        {/* Hero Section */}
        <section className="bg-[#000000] text-white py-24 md:py-32">
          <div className="container mx-auto px-6 text-center">
            <h1 className="hero-headline mb-6">
              Frequently Asked Questions
            </h1>
            <p className="sub-headline text-[#f5f5f7] max-w-3xl mx-auto">
              Find answers to common questions about our services and how to get the most out of them.
            </p>
          </div>
        </section>

        {/* FAQ Content */}
        <section className="bg-[#f5f5f7] py-20 md:py-28">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto space-y-16">
              {faqs.map((category, idx) => (
                <div key={idx}>
                  <h2 className="section-headline text-[#1d1d1f] mb-8">
                    {category.category}
                  </h2>
                  <div className="space-y-6">
                    {category.questions.map((faq, faqIdx) => (
                      <div
                        key={faqIdx}
                        className="bg-white rounded-[18px] p-8 hover:shadow-lg transition-shadow"
                      >
                        <h3 className="text-2xl font-semibold text-[#1d1d1f] mb-4">
                          {faq.question}
                        </h3>
                        <p className="body-large text-[#6e6e73]">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-[#000000] text-white py-20 md:py-28">
          <div className="container mx-auto px-6 text-center">
            <h2 className="section-headline mb-6">
              Still have questions?
            </h2>
            <p className="body-large text-[#f5f5f7] mb-8 max-w-2xl mx-auto">
              Our support team is here to help. Get in touch and we'll get back to you as soon as possible.
            </p>
            <a
              href="/contact"
              className="inline-block bg-[#0071e3] text-white px-6 py-3 rounded-full button-text hover:bg-[#0077ed] transition-colors"
            >
              Contact us
            </a>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
