import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const stats = [
  { value: 5000, suffix: "+", label: "Students Placed" },
  { value: 150, suffix: "+", label: "Industry Partners" },
  { value: 25, suffix: "+", label: "Years of Excellence" },
  { value: 95, suffix: "%", label: "Placement Rate" },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} className="text-gold-gradient font-display text-5xl md:text-6xl font-bold">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-deep via-navy-elevated/50 to-navy-deep" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.75_0.12_85/0.05)_0%,transparent_50%)]" />

      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle, oklch(0.75 0.12 85) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-serif text-gold-champagne/60 tracking-[0.3em] text-sm mb-4 italic">EXCELLENCE IN NUMBERS</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Our Legacy of <span className="text-gold-gradient">Achievement</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative group text-center p-8 rounded-2xl bg-navy-elevated/50 border border-border/30 hover:border-gold-core/30 transition-all duration-500"
            >
              {/* Glow behind */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(ellipse_at_center,oklch(0.75_0.12_85/0.08)_0%,transparent_70%)]" />
              <div className="relative z-10">
                <CountUp target={stat.value} suffix={stat.suffix} />
                <p className="mt-3 text-sm tracking-wider text-muted-foreground font-sans uppercase">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
