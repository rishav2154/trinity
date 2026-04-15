import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import campusHero from "@/assets/campus-hero.jpg";
import campusVideoAsset from "@/assets/campus-hero-video.mp4.asset.json";

function FloatingParticle({ delay, x, y, size }: { delay: number; x: string; y: string; size: number }) {
  return (
    <motion.div
      className="absolute rounded-full bg-gold-core/20"
      style={{ left: x, top: y, width: size, height: size }}
      animate={{
        y: [0, -30, -60, -30, 0],
        x: [0, 15, -10, 20, 0],
        opacity: [0.2, 0.5, 0.3, 0.6, 0.2],
        scale: [1, 1.2, 0.9, 1.1, 1],
      }}
      transition={{ duration: 8 + delay, repeat: Infinity, ease: "easeInOut", delay }}
    />
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [showVideo, setShowVideo] = useState(false);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Transition to video after 7 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowVideo(true), 7000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen overflow-hidden flex items-center">
      {/* Background layers */}
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep via-navy-elevated to-navy-deep" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,oklch(0.75_0.12_85/0.06)_0%,transparent_60%)]" />
        <div className="absolute inset-0 cinematic-vignette" />
      </motion.div>

      {/* Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <FloatingParticle delay={0} x="10%" y="20%" size={4} />
        <FloatingParticle delay={1.5} x="45%" y="30%" size={3} />
        <FloatingParticle delay={0.8} x="30%" y="60%" size={5} />
        <FloatingParticle delay={2} x="70%" y="70%" size={3} />
        <FloatingParticle delay={1} x="25%" y="40%" size={4} />
        <FloatingParticle delay={2.5} x="20%" y="80%" size={3} />
        <FloatingParticle delay={0.5} x="55%" y="50%" size={4} />
        <FloatingParticle delay={1.8} x="60%" y="15%" size={3} />
      </div>

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-10 w-full max-w-7xl mx-auto px-6 py-32 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left column */}
        <div className="space-y-8">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold-core/10 border border-gold-core/30 text-gold-champagne text-sm tracking-widest font-medium">
              <span className="w-2 h-2 rounded-full bg-gold-core animate-pulse" />
              ESTABLISHED 1995 · DWARKA, NEW DELHI
            </span>
          </motion.div>

          <div>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95]">
              <motion.span initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }} className="block text-foreground">
                Light to
              </motion.span>
              <motion.span initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }} className="block text-gold-gradient gold-glow-text">
                Enlighten
              </motion.span>
            </h1>
            <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1, delay: 1 }} className="h-[3px] w-40 bg-gold-core mt-4 origin-left" />
          </div>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.2 }}
            className="font-serif text-base md:text-lg text-muted-foreground max-w-lg leading-relaxed italic">
            Empowering future leaders through excellence in education, innovation, and holistic development since 25+ years. Affiliated to GGSIP University · NAAC Accredited.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.4 }} className="flex flex-wrap gap-4">
            <Link to="/programs" className="group relative px-8 py-4 bg-gold-core text-navy-deep font-semibold tracking-wide rounded-lg overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_40px_oklch(0.75_0.12_85/0.3)]">
              <span className="relative z-10">Explore Programs</span>
              <div className="absolute inset-0 bg-gradient-to-r from-gold-champagne to-gold-core opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
            <Link to="/about" className="group px-8 py-4 border border-gold-core/40 text-gold-champagne font-semibold tracking-wide rounded-lg transition-all duration-300 hover:bg-gold-core/10 hover:border-gold-core/60 hover:-translate-y-1">
              Discover Trinity
            </Link>
          </motion.div>
        </div>

        {/* Right column — image → video */}
        <motion.div initial={{ opacity: 0, x: 60, scale: 0.95 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: 1, delay: 0.6 }} className="relative hidden lg:block">
          <div className="relative rounded-2xl overflow-hidden aspect-[3/2]">
            {/* Static image — always present as base layer for sizing */}
            <img
              src={campusHero}
              alt="Trinity Institute of Professional Studies campus building"
              width={960}
              height={640}
              className="absolute inset-0 w-full h-full object-cover rounded-2xl"
            />
            {/* Video — fades in over the image */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: showVideo ? 1 : 0 }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0"
            >
              <video
                src={campusVideoAsset.url}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover rounded-2xl"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-navy-deep/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/40 to-transparent" />
          </div>
          <div className="absolute -inset-4 bg-[radial-gradient(ellipse_at_center,oklch(0.75_0.12_85/0.08)_0%,transparent_70%)] -z-10 blur-2xl" />
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs tracking-[0.3em] text-muted-foreground font-sans">SCROLL</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown size={20} className="text-gold-core/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
