import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";

const footerLinks = {
  "Quick Links": [
    { label: "About TIPS", to: "/about" },
    { label: "Programs", to: "/programs" },
    { label: "Admissions", to: "/contact" },
    { label: "Placements", to: "/placements" },
  ],
  "Programs": [
    { label: "BBA", to: "/programs" },
    { label: "BCA", to: "/programs" },
    { label: "B.Com (Hons)", to: "/programs" },
    { label: "MBA", to: "/programs" },
  ],
  "Campus": [
    { label: "Infrastructure", to: "/campus" },
    { label: "Campus Life", to: "/campus" },
    { label: "Library", to: "/campus" },
    { label: "Labs", to: "/campus" },
  ],
};

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <footer ref={ref} className="relative pt-24 pb-8 overflow-hidden">
      <div className="absolute inset-0 bg-navy-deep" />
      {/* Subtle texture */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle, oklch(0.75 0.12 85) 1px, transparent 1px)`,
          backgroundSize: "30px 30px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Top section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid lg:grid-cols-5 gap-12 mb-16"
        >
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-12 w-12 rounded-lg bg-gold-core/10 border border-gold-core/30 flex items-center justify-center">
                <span className="font-display text-xl font-bold text-gold-gradient">T</span>
              </div>
              <div>
                <span className="font-display text-lg font-semibold text-foreground block">TRINITY</span>
                <span className="text-[10px] tracking-[0.15em] text-muted-foreground">INSTITUTE OF PROFESSIONAL STUDIES</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-sm">
              Affiliated to Guru Gobind Singh Indraprastha University, New Delhi. 
              Committed to excellence in education since our founding.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin size={16} className="text-gold-core/60" />
                <span>Dwarka, New Delhi, India</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone size={16} className="text-gold-core/60" />
                <span>+91-11-XXXX-XXXX</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail size={16} className="text-gold-core/60" />
                <span>info@tips.edu.in</span>
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display text-sm font-semibold text-foreground tracking-wider mb-6">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="group flex items-center gap-1 text-sm text-muted-foreground hover:text-gold-champagne transition-colors duration-300"
                    >
                      {link.label}
                      <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="shimmer-divider mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Trinity Institute of Professional Studies. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Use", "Sitemap"].map((item) => (
              <span key={item} className="text-xs text-muted-foreground hover:text-gold-champagne transition-colors cursor-pointer">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
