import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CTASection } from "@/components/CTASection";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Trinity Institute of Professional Studies" },
      { name: "description", content: "Get in touch with TIPS for admissions, inquiries, and campus visits." },
      { property: "og:title", content: "Contact — TIPS" },
      { property: "og:description", content: "Reach out to Trinity Institute for admissions and inquiries." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="min-h-screen bg-navy-deep">
      <Navbar />
      <div className="pt-32 pb-20">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <p className="font-serif text-gold-champagne/60 tracking-[0.3em] text-sm mb-4 italic">GET IN TOUCH</p>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-4">
              Contact <span className="text-gold-gradient">Us</span>
            </h1>
            <div className="shimmer-divider w-24 mx-auto mt-6" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact info cards */}
            <div className="space-y-6">
              {[
                { icon: MapPin, title: "Visit Us", detail: "Dwarka Sector-9, New Delhi - 110077" },
                { icon: Phone, title: "Call Us", detail: "+91-11-XXXX-XXXX" },
                { icon: Mail, title: "Email Us", detail: "info@tips.edu.in" },
                { icon: Clock, title: "Office Hours", detail: "Mon–Sat: 9:00 AM – 5:00 PM" },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-start gap-4 p-6 rounded-2xl bg-navy-elevated/50 border border-border/20 hover:border-gold-core/30 transition-all duration-500"
                  >
                    <div className="h-12 w-12 rounded-xl bg-gold-core/10 border border-gold-core/20 flex items-center justify-center shrink-0">
                      <Icon size={20} className="text-gold-core" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-foreground">{item.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{item.detail}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Contact form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="p-8 rounded-2xl bg-navy-elevated/50 border border-border/20"
            >
              <h3 className="font-display text-xl font-semibold text-foreground mb-6">Send a Message</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 rounded-lg bg-navy-surface/50 border border-border/30 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold-core/50 transition-colors text-sm"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-3 rounded-lg bg-navy-surface/50 border border-border/30 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold-core/50 transition-colors text-sm"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full px-4 py-3 rounded-lg bg-navy-surface/50 border border-border/30 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold-core/50 transition-colors text-sm"
                />
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-navy-surface/50 border border-border/30 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold-core/50 transition-colors text-sm resize-none"
                />
                <button
                  type="submit"
                  className="w-full py-3 bg-gold-core text-navy-deep font-semibold tracking-wide rounded-lg hover:-translate-y-0.5 hover:shadow-[0_0_25px_oklch(0.75_0.12_85/0.3)] transition-all duration-300"
                >
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
      <CTASection />
      <Footer />
    </div>
  );
}
