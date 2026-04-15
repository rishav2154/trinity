import { Link, useLocation } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, GraduationCap } from "lucide-react";

const navLinks = [
  { label: "Home", to: "/" as const },
  { label: "Programs", to: "/programs" as const },
  { label: "About", to: "/about" as const },
  { label: "Placements", to: "/placements" as const },
  { label: "Campus", to: "/campus" as const },
  { label: "Contact", to: "/contact" as const },
];

const tickerItems = [
  "📅 Admissions Open 2025-26 — Apply Now!",
  "🏢 Placement Drive: Amazon, Deloitte, EY visiting campus",
  "📌 Last Date for BBA/BCA Applications: May 30, 2025",
  "🏆 NAAC \"A\" Grade Re-accreditation Achieved",
  "🎓 Convocation Ceremony: March 15-17",
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [tickerVisible, setTickerVisible] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      {/* Ticker Bar */}
      <AnimatePresence>
        {tickerVisible && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="fixed top-0 left-0 right-0 z-[60] bg-gold-core overflow-hidden"
          >
            <div className="relative flex items-center h-8">
              <div className="flex-1 overflow-hidden">
                <div className="flex animate-marquee whitespace-nowrap">
                  {[...tickerItems, ...tickerItems].map((item, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center px-8 text-xs font-medium text-navy-deep tracking-wide"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setTickerVisible(false)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-navy-deep/60 hover:text-navy-deep transition-colors"
              >
                <X size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contact Info Bar */}
      <div
        className={`fixed left-0 right-0 z-[55] bg-navy-elevated/90 border-b border-border/20 transition-all duration-300 ${
          tickerVisible ? "top-8" : "top-0"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 flex items-center justify-between h-9">
          <div className="flex items-center gap-6">
            <a href="tel:+911125090607" className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-gold-core transition-colors">
              <Phone size={12} />
              <span>+91-11-2509 0607</span>
            </a>
            <a href="mailto:info@tips.edu.in" className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground hover:text-gold-core transition-colors">
              <Mail size={12} />
              <span>info@tips.edu.in</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:flex items-center gap-1.5 text-xs text-gold-core/80">
              <GraduationCap size={13} />
              Admissions Open 2025-26
            </span>
            <Link
              to="/contact"
              className="px-4 py-1 text-[11px] font-semibold tracking-wide bg-gold-core text-navy-deep rounded-md hover:shadow-[0_0_15px_oklch(0.75_0.12_85/0.3)] transition-all duration-300"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed left-0 right-0 z-50 transition-all duration-700 ${
          tickerVisible ? "top-[4.25rem]" : "top-9"
        } ${
          scrolled
            ? "bg-glass border-b border-gold-core/10"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="h-10 w-10 rounded-lg bg-gold-core/10 border border-gold-core/30 flex items-center justify-center group-hover:border-gold-core/60 transition-all duration-500">
                  <span className="font-display text-lg font-bold text-gold-gradient">T</span>
                </div>
                <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 gold-glow" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-sm font-semibold tracking-wider text-foreground">
                  TRINITY
                </span>
                <span className="text-[10px] tracking-[0.2em] text-muted-foreground font-sans">
                  INSTITUTE OF PROFESSIONAL STUDIES
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="relative px-4 py-2 text-sm font-medium tracking-wide text-muted-foreground hover:text-foreground transition-colors duration-300 group"
                  activeProps={{ className: "text-foreground" }}
                >
                  {link.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-0 bg-gold-core group-hover:w-3/4 transition-all duration-300 rounded-full" />
                </Link>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <Link
                to="/contact"
                className="px-6 py-2.5 text-sm font-semibold tracking-wide bg-gold-core text-navy-deep rounded-lg hover:-translate-y-0.5 hover:shadow-[0_0_25px_oklch(0.75_0.12_85/0.3)] transition-all duration-300"
              >
                Apply Now
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-foreground"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-navy-deep/98 backdrop-blur-xl pt-32 px-6"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={link.to}
                    className="block py-4 text-2xl font-display font-medium text-foreground border-b border-border/30 hover:text-gold-core transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-6"
              >
                <Link
                  to="/contact"
                  className="block w-full text-center px-6 py-4 text-lg font-semibold bg-gold-core text-navy-deep rounded-lg"
                >
                  Apply Now
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
