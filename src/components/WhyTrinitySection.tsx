import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen, Briefcase, Brain, Factory, Music, Heart, Users, Zap,
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const segments = [
  { label: "Academic Excellence", icon: BookOpen, desc: "Rigorous curriculum with industry-aligned pedagogy and world-class faculty mentoring every student toward mastery.", color: "oklch(0.78 0.14 65)" },
  { label: "Professional Development", icon: Briefcase, desc: "Career-oriented training, certifications, and mock interviews preparing students for competitive global markets.", color: "oklch(0.72 0.14 155)" },
  { label: "Intellectual Growth", icon: Brain, desc: "Research initiatives, thought leadership, and interdisciplinary learning fostering critical thinking.", color: "oklch(0.7 0.15 300)" },
  { label: "Industry Exposure", icon: Factory, desc: "Live projects, internships, and corporate visits bridging the gap between academia and industry.", color: "oklch(0.75 0.12 220)" },
  { label: "Co-curricular Engagement", icon: Music, desc: "Clubs, societies, and cultural festivals nurturing creativity and leadership beyond the classroom.", color: "oklch(0.72 0.14 15)" },
  { label: "Physical Well-being", icon: Heart, desc: "State-of-the-art sports facilities and wellness programs for holistic health.", color: "oklch(0.7 0.16 30)" },
  { label: "Social Responsibility", icon: Users, desc: "Community service, sustainability drives, and social impact initiatives shaping conscientious leaders.", color: "oklch(0.68 0.12 180)" },
  { label: "Skill Enhancement", icon: Zap, desc: "Workshops, hackathons, and skill-building bootcamps for future-ready competencies.", color: "oklch(0.8 0.14 90)" },
];

function OrbitRings() {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
      {/* Multiple concentric rings with different styles */}
      <circle cx="50" cy="50" r="46" fill="none" stroke="oklch(0.75 0.12 85 / 0.02)" strokeWidth="0.1" />
      <circle cx="50" cy="50" r="44" fill="none" stroke="oklch(0.75 0.12 85 / 0.06)" strokeWidth="0.15" />
      
      {/* Main orbit ring with gradient */}
      <circle cx="50" cy="50" r="42" fill="none" stroke="oklch(0.75 0.12 85 / 0.12)" strokeWidth="0.3" />
      
      {/* Dashed inner rings */}
      <circle cx="50" cy="50" r="34" fill="none" stroke="oklch(0.75 0.12 85 / 0.06)" strokeWidth="0.15" strokeDasharray="2 2">
        <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="80s" repeatCount="indefinite" />
      </circle>
      <circle cx="50" cy="50" r="26" fill="none" stroke="oklch(0.75 0.12 85 / 0.04)" strokeWidth="0.1" strokeDasharray="1 3">
        <animateTransform attributeName="transform" type="rotate" from="360 50 50" to="0 50 50" dur="60s" repeatCount="indefinite" />
      </circle>
      <circle cx="50" cy="50" r="18" fill="none" stroke="oklch(0.75 0.12 85 / 0.03)" strokeWidth="0.08" strokeDasharray="0.5 4">
        <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="45s" repeatCount="indefinite" />
      </circle>

      {/* Decorative dots orbiting */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <g key={`dot-${angle}`}>
            <circle cx={50 + 34 * Math.cos(rad)} cy={50 + 34 * Math.sin(rad)} r="0.3" fill="oklch(0.75 0.12 85 / 0.12)">
              <animateTransform attributeName="transform" type="rotate" from={`${angle} 50 50`} to={`${angle + 360} 50 50`} dur="80s" repeatCount="indefinite" />
            </circle>
          </g>
        );
      })}

      {/* Pulsing ring */}
      <circle cx="50" cy="50" r="42" fill="none" stroke="oklch(0.75 0.12 85 / 0.05)" strokeWidth="0.5">
        <animate attributeName="r" values="41;43;41" dur="4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.05;0.15;0.05" dur="4s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

function CenterOrb({ pulsePhase, active }: { pulsePhase: number; active: number | null }) {
  const activeColor = active !== null ? segments[active].color : "oklch(0.75 0.12 85)";

  return (
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
      {/* Outer pulse rings */}
      <div className="absolute -inset-8 rounded-full border border-gold-core/5 animate-ping" style={{ animationDuration: "4s" }} />
      <div className="absolute -inset-6 rounded-full border border-gold-core/10 animate-ping" style={{ animationDuration: "3s", animationDelay: "0.5s" }} />
      <div className="absolute -inset-4 rounded-full border border-gold-core/15 animate-ping" style={{ animationDuration: "3.5s", animationDelay: "1s" }} />

      {/* Halo glow */}
      <div
        className="absolute -inset-10 rounded-full blur-xl transition-all duration-1000 pointer-events-none"
        style={{ background: `radial-gradient(circle, ${activeColor} / 0.08, transparent 70%)` }}
      />

      {/* Main orb */}
      <motion.div
        animate={{
          boxShadow: `0 0 ${35 + 15 * Math.sin(pulsePhase)}px oklch(0.75 0.12 85 / ${0.2 + 0.1 * Math.sin(pulsePhase)}), 0 0 ${60 + 20 * Math.sin(pulsePhase)}px oklch(0.75 0.12 85 / ${0.08 + 0.05 * Math.sin(pulsePhase)}), inset 0 0 25px oklch(0.75 0.12 85 / 0.05)`,
        }}
        className="h-28 w-28 md:h-32 md:w-32 rounded-full flex items-center justify-center relative overflow-hidden"
        style={{
          background: `radial-gradient(circle at 30% 30%, oklch(0.28 0.05 250), oklch(0.16 0.04 250))`,
          border: `2px solid oklch(0.75 0.12 85 / ${0.3 + 0.15 * Math.sin(pulsePhase)})`,
        }}
      >
        {/* Inner shimmer */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: "conic-gradient(from 0deg, transparent, oklch(0.75 0.12 85 / 0.05), transparent, oklch(0.75 0.12 85 / 0.08), transparent)",
            animation: "spin 8s linear infinite",
          }}
        />

        <div className="text-center relative z-10">
          <span className="font-display text-2xl md:text-3xl font-bold text-gold-gradient block">TIPS</span>
          <span className="text-[7px] md:text-[8px] tracking-[0.3em] text-gold-dim font-medium">360° GROWTH</span>
        </div>
      </motion.div>
    </div>
  );
}

function OrbitNode({ seg, index, total, isActive, onHover, onLeave }: {
  seg: typeof segments[0]; index: number; total: number; isActive: boolean; onHover: () => void; onLeave: () => void;
}) {
  const angle = (index * 360) / total - 90;
  const rad = (angle * Math.PI) / 180;
  const radius = 42;
  const x = 50 + radius * Math.cos(rad);
  const y = 50 + radius * Math.sin(rad);
  const Icon = seg.icon;

  return (
    <div
      className="absolute z-30 cursor-pointer"
      style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <motion.div
        animate={{
          scale: isActive ? 1.4 : 1,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
        className="flex flex-col items-center gap-2"
      >
        {/* Node glow effect */}
        {isActive && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 2.5, opacity: 1 }}
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              background: `radial-gradient(circle, ${seg.color} / 0.15, transparent 70%)`,
              filter: "blur(8px)",
            }}
          />
        )}

        <motion.div
          animate={{
            boxShadow: isActive
              ? `0 0 20px ${seg.color} / 0.4, 0 0 40px ${seg.color} / 0.15, 0 0 60px oklch(0.75 0.12 85 / 0.1)`
              : "0 0 0px transparent",
          }}
          transition={{ duration: 0.5 }}
          className={`h-12 w-12 md:h-14 md:w-14 rounded-full flex items-center justify-center transition-all duration-500 relative overflow-hidden ${
            isActive
              ? "border-2 border-gold-core bg-gold-core/15"
              : "bg-navy-elevated/90 border border-border/30 hover:border-gold-dim/40"
          }`}
        >
          {/* Inner gradient on active */}
          {isActive && (
            <div
              className="absolute inset-0 rounded-full"
              style={{ background: `radial-gradient(circle at 30% 30%, ${seg.color} / 0.2, transparent 70%)` }}
            />
          )}
          <Icon size={18} className={`relative z-10 transition-all duration-500 ${isActive ? "text-gold-core" : "text-muted-foreground/60"}`} />
        </motion.div>

        {/* Label */}
        <motion.span
          animate={{
            opacity: isActive ? 1 : 0.35,
            y: isActive ? 0 : 2,
          }}
          transition={{ duration: 0.3 }}
          className={`text-[8px] md:text-[10px] font-medium text-center max-w-[72px] leading-tight ${
            isActive ? "text-gold-core" : "text-muted-foreground/40"
          }`}
        >
          {seg.label}
        </motion.span>
      </motion.div>
    </div>
  );
}

function BeamLines({ active }: { active: number | null }) {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
      {segments.map((seg, i) => {
        const angle = (i * 360) / segments.length - 90;
        const rad = (angle * Math.PI) / 180;
        const ex = 50 + 42 * Math.cos(rad);
        const ey = 50 + 42 * Math.sin(rad);
        const isActive = active === i;

        return (
          <g key={`beam-${i}`}>
            {/* Connection line */}
            <line
              x1="50" y1="50" x2={ex} y2={ey}
              stroke={isActive ? "oklch(0.75 0.12 85 / 0.35)" : "oklch(0.75 0.12 85 / 0.04)"}
              strokeWidth={isActive ? "0.4" : "0.1"}
              className="transition-all duration-700"
            />

            {/* Energy particle traveling along beam */}
            {isActive && (
              <>
                <circle r="0.6" fill="oklch(0.75 0.12 85 / 0.9)">
                  <animateMotion dur="1.2s" repeatCount="indefinite" path={`M50,50 L${ex},${ey}`} />
                </circle>
                <circle r="1.2" fill="oklch(0.75 0.12 85 / 0.2)">
                  <animateMotion dur="1.2s" repeatCount="indefinite" path={`M50,50 L${ex},${ey}`} />
                </circle>
                {/* Return particle */}
                <circle r="0.4" fill="oklch(0.75 0.12 85 / 0.5)">
                  <animateMotion dur="1.8s" repeatCount="indefinite" path={`M${ex},${ey} L50,50`} />
                </circle>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function DetailPanel({ active }: { active: number | null }) {
  return (
    <div className="relative w-full max-w-md min-h-[360px] rounded-3xl border border-border/15 bg-navy-elevated/30 backdrop-blur-md overflow-hidden flex items-center justify-center p-8">
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-16 h-16 border-t border-l border-gold-core/15 rounded-tl-3xl" />
      <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-gold-core/10 rounded-tr-3xl" />
      <div className="absolute bottom-0 left-0 w-16 h-16 border-b border-l border-gold-core/10 rounded-bl-3xl" />
      <div className="absolute bottom-0 right-0 w-16 h-16 border-b border-r border-gold-core/15 rounded-br-3xl" />

      {/* Background mesh */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: "radial-gradient(oklch(0.75 0.12 85) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }} />

      <AnimatePresence mode="wait">
        {active !== null ? (
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 40, scale: 0.9, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -30, scale: 0.95, filter: "blur(5px)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center relative z-10"
          >
            {/* Background glow for active segment */}
            <div
              className="absolute inset-0 -m-8 rounded-3xl pointer-events-none"
              style={{ background: `radial-gradient(ellipse at center, ${segments[active].color} / 0.06, transparent 70%)` }}
            />

            {/* Icon */}
            <motion.div
              initial={{ rotate: -15, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
              className="relative mx-auto mb-7 h-24 w-24 rounded-3xl flex items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${segments[active].color} / 0.15, oklch(0.75 0.12 85 / 0.05))`,
                border: `1px solid ${segments[active].color} / 0.3`,
                boxShadow: `0 0 40px ${segments[active].color} / 0.15, 0 0 80px oklch(0.75 0.12 85 / 0.05)`,
              }}
            >
              {/* Spinning accent ring */}
              <div
                className="absolute -inset-2 rounded-3xl"
                style={{
                  border: `1px dashed ${segments[active].color} / 0.15`,
                  animation: "spin 15s linear infinite",
                }}
              />
              {(() => { const Icon = segments[active].icon; return <Icon size={40} className="text-gold-core" />; })()}
            </motion.div>

            {/* Label */}
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="relative font-display text-2xl md:text-3xl font-bold text-foreground mb-4 gold-glow-text"
            >
              {segments[active].label}
            </motion.h3>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="shimmer-divider w-20 mx-auto mb-5 origin-center"
            />

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="relative text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto"
            >
              {segments[active].desc}
            </motion.p>

            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, type: "spring" }}
              className="relative mt-7 inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gold-core/20 bg-gold-core/5"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-core opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-core" />
              </span>
              <span className="text-[10px] tracking-[0.2em] text-gold-core/80 uppercase font-medium">Active Node</span>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center">
            <div className="w-20 h-20 mx-auto mb-5 rounded-full border border-border/20 flex items-center justify-center relative">
              <div className="absolute inset-0 rounded-full border border-gold-core/5 animate-ping" style={{ animationDuration: "3s" }} />
              <div className="w-3 h-3 rounded-full bg-gold-core/30 animate-pulse" />
            </div>
            <p className="text-muted-foreground/30 text-sm italic font-serif">
              Hover over the orbit to explore
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function WhyTrinitySection() {
  const [active, setActive] = useState<number | null>(null);
  const [userInteracting, setUserInteracting] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [pulsePhase, setPulsePhase] = useState(0);
  const { ref, isVisible } = useScrollAnimation();

  useEffect(() => {
    let raf: number;
    const tick = () => {
      setPulsePhase((p) => p + 0.025);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Auto-rotate when not interacting
  useEffect(() => {
    if (userInteracting) return;
    const interval = setInterval(() => {
      setActive((prev) => ((prev ?? -1) + 1) % segments.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [userInteracting]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const midX = rect.width / 2;
    const midY = rect.height / 2;
    setTilt({ x: -((y - midY) / midY) * 6, y: ((x - midX) / midX) * 6 });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
    setUserInteracting(false);
  }, []);

  return (
    <section className="relative py-36 overflow-hidden">
      {/* Layered backgrounds */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-deep via-navy-elevated/20 to-navy-deep" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,oklch(0.75_0.12_85/0.04)_0%,transparent_40%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,oklch(0.75_0.12_85/0.03)_0%,transparent_50%)]" />

      {/* Floating ambient particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gold-core/15"
            style={{
              width: `${2 + (i % 3)}px`,
              height: `${2 + (i % 3)}px`,
              left: `${10 + i * 9}%`,
              top: `${15 + (i % 4) * 22}%`,
            }}
            animate={{
              y: [0, -50 - i * 5, 0],
              x: [0, (i % 2 === 0 ? 15 : -15), 0],
              opacity: [0.05, 0.3, 0.05],
            }}
            transition={{ duration: 6 + i * 0.8, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
          />
        ))}
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-24"
        >
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            animate={isVisible ? { opacity: 1, letterSpacing: "0.3em" } : {}}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="font-serif text-gold-champagne/50 text-sm mb-5 italic uppercase"
          >
            The Trinity Difference
          </motion.p>

          <h2 className="font-display text-5xl md:text-7xl font-bold text-foreground mb-5">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Why Choose{" "}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-gold-gradient relative"
            >
              Trinity?
              <motion.div
                initial={{ scaleX: 0 }}
                animate={isVisible ? { scaleX: 1 } : {}}
                transition={{ duration: 0.8, delay: 1 }}
                className="absolute -bottom-2 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-core/50 to-transparent origin-left"
              />
            </motion.span>
          </h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ delay: 0.7 }}
            className="text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed"
          >
            Eight pillars shaping a complete transformation through academics, innovation, and real-world exposure.
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={isVisible ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.9 }}
            className="shimmer-divider w-28 mx-auto mt-8 origin-center"
          />
        </motion.div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Orbit */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-lg lg:max-w-xl aspect-square flex-shrink-0"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: "1200px" }}
          >
            <div
              className="relative w-full h-full transition-transform duration-700 ease-out"
              style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
            >
              <OrbitRings />
              <CenterOrb pulsePhase={pulsePhase} active={active} />
              <BeamLines active={active} />
              {segments.map((seg, i) => (
                <OrbitNode
                  key={seg.label}
                  seg={seg}
                  index={i}
                  total={segments.length}
                  isActive={active === i}
                  onHover={() => { setActive(i); setUserInteracting(true); }}
                  onLeave={() => {}}
                />
              ))}
            </div>
          </motion.div>

          {/* Right Panel */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex-1 min-h-[360px] flex items-center justify-center"
          >
            <DetailPanel active={active} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
