import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import GlowOrb from "@/components/effects/GlowOrb";

const recruiters = [
  { name: 'Amazon', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
  { name: 'Paytm', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Paytm_Logo_%28standalone%29.svg' },
  { name: 'Cognizant', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/12/Cognizant%27s_logo.svg' },
  { name: 'Wipro', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg' },
  { name: 'TCS', logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg' },
  { name: 'Google', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
  { name: 'Capgemini', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/97/Capgemini_201x_logo.svg' },
  { name: 'Infosys', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg' },
  { name: 'IBM', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg' },
  { name: 'Genpact', logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Genpact_logo.svg' },
  { name: 'Deloitte', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/56/Deloitte.svg' },
  { name: 'Accenture', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg' },
  { name: 'Microsoft', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg' },
  { name: 'HCL', logo: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/HCL_Technologies_logo.svg' },
  { name: 'HDFC Bank', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/28/HDFC_Bank_Logo.svg' },
  { name: 'ICICI Bank', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/12/ICICI_Bank_Logo.svg' },
  { name: 'KPMG', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/9d/KPMG_logo.svg' },
  { name: 'EY', logo: 'https://upload.wikimedia.org/wikipedia/commons/3/34/EY_logo_2019.svg' },
];

function LogoCard({ recruiter, index, isVisible }: { recruiter: typeof recruiters[0]; index: number; isVisible: boolean }) {
  const [hovered, setHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay: 0.05 * index, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      className="group relative flex items-center justify-center h-28 rounded-2xl overflow-hidden cursor-pointer"
    >
      {/* Base */}
      <div className="absolute inset-0 bg-navy-elevated/60 backdrop-blur-sm" />

      {/* Mouse-tracking spotlight */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(200px circle at ${mousePos.x}% ${mousePos.y}%, oklch(0.75 0.12 85 / 0.15), transparent 60%)`,
        }}
      />

      {/* Border */}
      <div className="absolute inset-0 rounded-2xl border border-border/15 group-hover:border-gold-core/30 transition-all duration-500" />

      {/* Top shine */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0, scaleX: hovered ? 1 : 0.3 }}
        transition={{ duration: 0.5 }}
        className="absolute top-0 left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-transparent via-gold-core/50 to-transparent origin-center"
      />

      {/* Hover glow background */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl bg-[radial-gradient(ellipse_at_center,oklch(0.75_0.12_85/0.06)_0%,transparent_70%)]" />

      {/* Logo */}
      <motion.img
        src={recruiter.logo}
        alt={recruiter.name}
        loading="lazy"
        animate={{
          scale: hovered ? 1.15 : 1,
          filter: hovered ? "brightness(0) invert(1)" : "brightness(0) invert(1)",
        }}
        transition={{ duration: 0.4 }}
        className="relative h-8 max-w-[80%] object-contain opacity-40 group-hover:opacity-90 transition-opacity duration-500"
      />

      {/* Company name tooltip on hover */}
      <motion.div
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 5 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-2 left-0 right-0 text-center"
      >
        <span className="text-[9px] tracking-[0.15em] text-gold-core/60 font-medium uppercase">
          {recruiter.name}
        </span>
      </motion.div>

      {/* Bottom sweep */}
      <motion.div
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold-core/40 to-transparent origin-center"
      />
    </motion.div>
  );
}

export function RecruitersSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const end = 1200;
    const duration = 2000;
    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [inView]);

  return (
    <section className="relative py-32 overflow-hidden">
      <GlowOrb className="w-[500px] h-[500px] top-0 -left-32" />
      <GlowOrb className="w-96 h-96 bottom-10 -right-20" />

      {/* Subtle radial gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.18_0.04_250)_0%,oklch(0.15_0.04_250)_100%)]" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            animate={inView ? { opacity: 1, letterSpacing: "0.3em" } : {}}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="font-serif text-gold-core tracking-[0.3em] text-sm mb-5 uppercase"
          >
            Our Recruiters
          </motion.p>

          <h2 className="font-display text-5xl md:text-7xl font-bold text-foreground mb-5">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Top Companies{" "}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-gold-gradient"
            >
              Trust TIPS
            </motion.span>
          </h2>

          {/* Animated counter */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="inline-flex items-center gap-3 mb-4"
          >
            <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-gold-core/40" />
            <span className="font-display text-2xl font-bold text-gold-core">{count}+</span>
            <span className="text-muted-foreground text-sm">companies recruit from our campus</span>
            <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-gold-core/40" />
          </motion.div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.9 }}
            className="shimmer-divider w-20 mx-auto mt-6 origin-center"
          />
        </motion.div>

        {/* Logo grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {recruiters.map((r, i) => (
            <LogoCard key={r.name} recruiter={r} index={i} isVisible={inView} />
          ))}
        </div>

        {/* Bottom tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1.5 }}
          className="text-center mt-14"
        >
          <p className="text-[11px] tracking-[0.25em] text-muted-foreground/30 uppercase">
            And 1000+ more industry partners
          </p>
        </motion.div>
      </div>
    </section>
  );
}
