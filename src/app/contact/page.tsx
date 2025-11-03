"use client";

import NavigationHeader from "@/components/sections/home/navigation-header";
import Footer from "@/components/sections/home/FooterKundler";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <main className="min-h-screen bg-background">
      <NavigationHeader />
      
      <div className="pt-[44px]">
        {/* Hero Section */}
        <section className="bg-[#000000] text-white py-24 md:py-32">
          <div className="container mx-auto px-6 text-center">
            <h1 className="hero-headline mb-6">
              Get in touch.
            </h1>
            <p className="sub-headline text-[#f5f5f7] max-w-3xl mx-auto">
              We're here to help with any questions you have about our products and services.
            </p>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="bg-[#f5f5f7] py-20 md:py-28">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto">
              <div className="bg-white rounded-[18px] p-8 md:p-12 shadow-sm">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block body-medium text-[#1d1d1f] mb-2 font-medium">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg body-medium text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:border-transparent"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block body-medium text-[#1d1d1f] mb-2 font-medium">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg body-medium text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:border-transparent"
                      placeholder="Enter your email"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block body-medium text-[#1d1d1f] mb-2 font-medium">
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg body-medium text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:border-transparent"
                    >
                      <option value="">Select a subject</option>
                      <option value="product">Product Information</option>
                      <option value="support">Technical Support</option>
                      <option value="sales">Sales Inquiry</option>
                      <option value="feedback">Feedback</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block body-medium text-[#1d1d1f] mb-2 font-medium">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg body-medium text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:border-transparent resize-none"
                      placeholder="Tell us how we can help"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#0071e3] text-white px-6 py-4 rounded-full button-text hover:bg-[#0077ed] transition-colors font-medium"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="bg-white py-20 md:py-28">
          <div className="container mx-auto px-6">
            <h2 className="section-headline text-[#1d1d1f] text-center mb-16">
              Other ways to reach us
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
              <div className="text-center">
                <div className="w-16 h-16 bg-[#0071e3] rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-[#1d1d1f] mb-4">Phone</h3>
                <p className="body-medium text-[#6e6e73] mb-2">1-800-MY-APPLE</p>
                <p className="body-small text-[#6e6e73]">Available 7 days a week</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-[#0071e3] rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-[#1d1d1f] mb-4">Chat</h3>
                <p className="body-medium text-[#6e6e73] mb-2">Live chat support</p>
                <p className="body-small text-[#6e6e73]">Available during business hours</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-[#0071e3] rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-[#1d1d1f] mb-4">Visit</h3>
                <p className="body-medium text-[#6e6e73] mb-2">Find a Store</p>
                <p className="body-small text-[#6e6e73]">Get support at the Genius Bar</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-[#f5f5f7] py-20 md:py-28">
          <div className="container mx-auto px-6">
            <h2 className="section-headline text-[#1d1d1f] text-center mb-16">
              Frequently asked questions
            </h2>
            <div className="max-w-3xl mx-auto space-y-6">
              {[
                {
                  q: "What are your support hours?",
                  a: "Our support team is available 24/7 to assist you with any questions or concerns."
                },
                {
                  q: "How long does it take to get a response?",
                  a: "We aim to respond to all inquiries within 24 hours during business days."
                },
                {
                  q: "Can I schedule a call?",
                  a: "Yes, you can schedule a call with our support team through your account settings."
                },
                {
                  q: "Do you offer in-person support?",
                  a: "Yes, visit any of our retail locations for in-person support at the Genius Bar."
                }
              ].map((faq, index) => (
                <div key={index} className="bg-white rounded-[18px] p-6">
                  <h3 className="text-xl font-semibold text-[#1d1d1f] mb-3">{faq.q}</h3>
                  <p className="body-medium text-[#6e6e73]">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
