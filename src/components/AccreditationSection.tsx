import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const badges = [
  "NAAC Accredited",
  "GGSIP University",
  "UGC Recognized",
  "AICTE Approved",
  "ISO 9001:2015",
  "NBA Accredited",
];

export function AccreditationSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-navy-elevated/30" />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-center font-serif text-gold-champagne/50 tracking-[0.3em] text-xs mb-10 italic"
        >
          ACCREDITATIONS & AFFILIATIONS
        </motion.p>

        <div className="flex flex-wrap justify-center gap-4">
          {badges.map((badge, i) => (
            <motion.div
              key={badge}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group px-6 py-3 rounded-full bg-navy-elevated/60 border border-border/30 hover:border-gold-core/40 hover:bg-navy-elevated/80 transition-all duration-500 cursor-default"
            >
              <span className="text-sm font-medium text-muted-foreground group-hover:text-gold-champagne transition-colors duration-300 tracking-wide">
                {badge}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
