import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Briefcase, Code, Film, TrendingUp, Scale, ArrowRight, Clock, Sparkles } from "lucide-react";

const programs = [
  {
    icon: Briefcase,
    emoji: "📊",
    title: "BBA",
    subtitle: "BACHELOR OF BUSINESS ADMINISTRATION",
    description: "Build leadership & management skills with real-world case studies and corporate mentoring.",
    duration: "3 Years",
    highlights: ["Marketing", "Finance", "HR"],
    gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    accentColor: "oklch(0.78 0.14 65)",
  },
  {
    icon: Code,
    emoji: "💻",
    title: "BCA",
    subtitle: "BACHELOR OF COMPUTER APPLICATIONS",
    description: "Master technology & innovation through hands-on coding, AI/ML, and full-stack development.",
    duration: "3 Years",
    highlights: ["AI/ML", "Web Dev", "Cloud"],
    gradient: "from-cyan-500/20 via-blue-500/10 to-transparent",
    accentColor: "oklch(0.75 0.12 220)",
  },
  {
    icon: Film,
    emoji: "🎬",
    title: "BJMC",
    subtitle: "BACHELOR OF JOURNALISM & MASS COMM.",
    description: "Shape narratives, influence media through storytelling, broadcasting, and digital journalism.",
    duration: "3 Years",
    highlights: ["Broadcasting", "Digital Media", "PR"],
    gradient: "from-purple-500/20 via-violet-500/10 to-transparent",
    accentColor: "oklch(0.7 0.15 300)",
  },
  {
    icon: TrendingUp,
    emoji: "📈",
    title: "B.Com",
    subtitle: "BACHELOR OF COMMERCE",
    description: "Excel in finance, accounting, and taxation with industry-relevant curriculum.",
    duration: "3 Years",
    highlights: ["Accounting", "Tax", "Banking"],
    gradient: "from-emerald-500/20 via-green-500/10 to-transparent",
    accentColor: "oklch(0.72 0.14 155)",
  },
  {
    icon: Scale,
    emoji: "⚖️",
    title: "BA LLB",
    subtitle: "BA + BACHELOR OF LAWS",
    description: "Pursue justice & legal excellence with moot courts, internships, and legal research.",
    duration: "5 Years",
    highlights: ["Moot Court", "Litigation", "Corporate Law"],
    gradient: "from-rose-500/20 via-pink-500/10 to-transparent",
    accentColor: "oklch(0.72 0.14 15)",
  },
];

function FloatingParticle({ delay, x, y }: { delay: number; x: string; y: string }) {
  return (
    <motion.div
      className="absolute w-1 h-1 rounded-full bg-gold-core/30"
      style={{ left: x, top: y }}
      animate={{
        y: [0, -30, 0],
        opacity: [0, 0.6, 0],
        scale: [0.5, 1.2, 0.5],
      }}
      transition={{ duration: 4, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function ProgramCard({ program, index }: { program: typeof programs[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const Icon = program.icon;

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, rotateX: 15 }}
      animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      className="group relative rounded-3xl overflow-hidden cursor-pointer flex-1 min-w-[200px]"
      style={{ perspective: "1000px" }}
    >
      {/* Base background */}
      <div className="absolute inset-0 bg-navy-elevated/90 rounded-3xl" />

      {/* Mouse-tracking spotlight */}
      <div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{
          background: `radial-gradient(400px circle at ${mousePos.x}% ${mousePos.y}%, oklch(0.75 0.12 85 / 0.12), transparent 60%)`,
        }}
      />

      {/* Animated border glow */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        className="absolute inset-0 rounded-3xl"
        style={{
          background: `conic-gradient(from ${hovered ? '180deg' : '0deg'}, oklch(0.75 0.12 85 / 0.5), transparent 30%, transparent 70%, oklch(0.75 0.12 85 / 0.3))`,
          padding: "1px",
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "xor",
          WebkitMaskComposite: "xor",
        }}
      />

      {/* Static border */}
      <div className="absolute inset-0 rounded-3xl border border-border/20 group-hover:border-gold-core/20 transition-colors duration-700" />

      {/* Top accent glow */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0, scaleX: hovered ? 1 : 0.3 }}
        transition={{ duration: 0.6 }}
        className="absolute top-0 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-gold-core/60 to-transparent origin-center"
      />

      {/* Mesh gradient overlay on hover */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0 rounded-3xl"
        style={{
          background: `radial-gradient(ellipse at 20% 0%, ${program.accentColor} / 0.08, transparent 50%), radial-gradient(ellipse at 80% 100%, oklch(0.75 0.12 85 / 0.05), transparent 50%)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 p-7 lg:p-8 flex flex-col gap-5">
        {/* Icon with orbital ring */}
        <div className="relative w-fit">
          <motion.div
            animate={{ rotate: hovered ? 360 : 0 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-2 rounded-full"
            style={{ border: `1px dashed oklch(0.75 0.12 85 / ${hovered ? 0.25 : 0.08})` }}
          />
          <motion.div
            animate={{ rotate: hovered ? -360 : 0 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-4 rounded-full"
            style={{ border: `1px dashed oklch(0.75 0.12 85 / ${hovered ? 0.12 : 0.03})` }}
          />
          <motion.div
            animate={{
              scale: hovered ? 1.1 : 1,
              boxShadow: hovered
                ? `0 0 30px ${program.accentColor} / 0.3, 0 0 60px oklch(0.75 0.12 85 / 0.15)`
                : "0 0 0px transparent",
            }}
            transition={{ duration: 0.5 }}
            className="h-16 w-16 rounded-2xl bg-navy-surface/80 border border-border/30 flex items-center justify-center group-hover:border-gold-core/40 transition-colors duration-500 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gold-core/0 group-hover:from-gold-core/10 to-transparent transition-all duration-500" />
            <Icon size={26} className="text-gold-core/60 group-hover:text-gold-core transition-all duration-500 relative z-10" />
          </motion.div>

          {/* Floating emoji */}
          <motion.span
            animate={{ y: hovered ? -8 : 0, scale: hovered ? 1.2 : 0.8, opacity: hovered ? 1 : 0 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="absolute -top-3 -right-3 text-xl"
          >
            {program.emoji}
          </motion.span>
        </div>

        {/* Title */}
        <div>
          <motion.h3
            animate={{ letterSpacing: hovered ? "0.05em" : "0em" }}
            transition={{ duration: 0.5 }}
            className="font-display text-3xl font-bold text-foreground mb-1.5 group-hover:text-gold-champagne transition-colors duration-500"
          >
            {program.title}
          </motion.h3>
          <p className="text-[9px] tracking-[0.2em] font-semibold text-gold-core/70 leading-tight">
            {program.subtitle}
          </p>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed">
          {program.description}
        </p>

        {/* Highlight chips */}
        <div className="flex flex-wrap gap-2">
          {program.highlights.map((h, hi) => (
            <motion.span
              key={h}
              animate={{ y: hovered ? 0 : 0, opacity: hovered ? 1 : 0.6 }}
              transition={{ delay: hi * 0.05 }}
              className="px-3 py-1.5 text-[10px] tracking-wide font-medium rounded-full bg-navy-surface/60 text-muted-foreground/80 border border-border/20 group-hover:border-gold-core/20 group-hover:text-gold-champagne/80 group-hover:bg-gold-core/5 transition-all duration-500"
            >
              {h}
            </motion.span>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-border/15 group-hover:border-gold-core/15 transition-colors duration-500">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs tracking-wide font-medium rounded-full border border-border/30 text-muted-foreground group-hover:border-gold-core/30 group-hover:text-gold-core/80 transition-all duration-500">
            <Clock size={12} />
            {program.duration}
          </span>
          <motion.div
            animate={{ x: hovered ? 6 : 0, scale: hovered ? 1.2 : 1 }}
            transition={{ duration: 0.3 }}
            className="h-8 w-8 rounded-full flex items-center justify-center bg-transparent group-hover:bg-gold-core/10 transition-all duration-500"
          >
            <ArrowRight size={16} className="text-gold-core/40 group-hover:text-gold-core transition-colors duration-300" />
          </motion.div>
        </div>
      </div>

      {/* Bottom sweep line */}
      <motion.div
        animate={{ scaleX: hovered ? 1 : 0, opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.6 }}
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-core to-transparent origin-center"
      />

      {/* Corner sparkle */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0 }}
        transition={{ delay: 0.2 }}
        className="absolute top-4 right-4"
      >
        <Sparkles size={14} className="text-gold-core/40" />
      </motion.div>
    </motion.div>
  );
}

export function ProgramsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % programs.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-36 overflow-hidden">
      {/* Deep layered background */}
      <div className="absolute inset-0 bg-navy-deep" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.75_0.12_85/0.04)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,oklch(0.75_0.12_85/0.03)_0%,transparent_40%)]" />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: "linear-gradient(oklch(0.75 0.12 85) 1px, transparent 1px), linear-gradient(90deg, oklch(0.75 0.12 85) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
      }} />

      {/* Floating particles */}
      {[...Array(12)].map((_, i) => (
        <FloatingParticle key={i} delay={i * 0.5} x={`${8 + i * 8}%`} y={`${20 + (i % 4) * 20}%`} />
      ))}

      {/* Ambient glow orbs */}
      <div className="absolute top-20 -left-40 w-80 h-80 rounded-full blur-3xl opacity-10 pointer-events-none" style={{ background: "radial-gradient(circle, oklch(0.75 0.12 85 / 0.5), transparent 70%)" }} />
      <div className="absolute bottom-20 -right-40 w-96 h-96 rounded-full blur-3xl opacity-8 pointer-events-none" style={{ background: "radial-gradient(circle, oklch(0.75 0.12 85 / 0.3), transparent 70%)" }} />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-24"
        >
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            animate={inView ? { opacity: 1, letterSpacing: "0.3em" } : {}}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="font-serif text-gold-champagne/60 text-sm mb-5 italic uppercase"
          >
            Our Programs
          </motion.p>

          <h2 className="font-display text-5xl md:text-7xl font-bold text-foreground mb-5 relative">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Shape Your{" "}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-gold-gradient relative"
            >
              Future
              <motion.div
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.8, delay: 1 }}
                className="absolute -bottom-2 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-core/50 to-transparent origin-left"
              />
            </motion.span>
          </h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-muted-foreground max-w-lg mx-auto text-sm leading-relaxed"
          >
            Industry-aligned programs designed to create tomorrow's leaders
          </motion.p>

          {/* Animated divider */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={inView ? { scaleX: 1, opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.9 }}
            className="shimmer-divider w-24 mx-auto mt-8 origin-center"
          />

          {/* Program indicator dots */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 1.2 }}
            className="flex items-center justify-center gap-2 mt-8"
          >
            {programs.map((p, i) => (
              <motion.div
                key={p.title}
                animate={{
                  scale: activeIndex === i ? 1.3 : 1,
                  backgroundColor: activeIndex === i ? "oklch(0.75 0.12 85)" : "oklch(0.75 0.12 85 / 0.2)",
                }}
                transition={{ duration: 0.4 }}
                className="w-2 h-2 rounded-full"
              />
            ))}
          </motion.div>
        </motion.div>

        {/* Cards grid */}
        <div className="flex flex-col md:flex-row gap-5">
          {programs.map((program, i) => (
            <ProgramCard key={program.title} program={program} index={i} />
          ))}
        </div>

        {/* Bottom tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-[11px] tracking-[0.3em] text-muted-foreground/40 uppercase font-medium">
            Affiliated to GGSIP University · NAAC Accredited
          </p>
        </motion.div>
      </div>
    </section>
  );
}
