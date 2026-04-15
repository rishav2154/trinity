import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import dignitary1 from "@/assets/dignitary-1.jpg";
import dignitary2 from "@/assets/dignitary-2.jpg";
import dignitary3 from "@/assets/dignitary-3.jpg";
import dignitary4 from "@/assets/dignitary-4.jpg";

const dignitaries = [
  {
    name: "Justice Arun Kumar Tyagi",
    image: dignitary1,
    desc: "Judicial Member NGT Delhi was invited as Guest Speaker in the eminent lecture series organized for the students of law.",
  },
  {
    name: "Shri Rajveer Singh Verma",
    image: dignitary2,
    desc: "Additional Secretary, Department of Legal Affairs, Ministry of Law & Justice, Government of India invites as the Chief guest in NITISAAR-Model United Nation Conference.",
  },
  {
    name: "Advocate Raghav Sabharwal",
    image: dignitary3,
    desc: "Advocate on Record, Supreme Court of India was invited as the judge for Finals of National Moot Court Competition.",
  },
  {
    name: "Shri Narottam Kaushal",
    image: dignitary4,
    desc: "Chairman Delhi Cooperative Tribunal & Ex Principal and Session Judge invited as Guest of Honor in Valedictory Session.",
  },
];

export function DignitariesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-deep via-navy-elevated/10 to-navy-deep" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="font-serif text-gold-core tracking-[0.3em] text-sm mb-4 uppercase">
            Distinguished Guests
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-4">
            Dignitaries <span className="text-gold-gradient">@ TIPS</span>
          </h2>
          <div className="shimmer-divider w-20 mx-auto mt-6" />
        </motion.div>

        {/* Dignitaries Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {dignitaries.map((d, i) => (
            <motion.div
              key={d.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.1, duration: 0.6 }}
              className="group text-center"
            >
              {/* Circular portrait with border glow */}
              <div className="relative mx-auto w-40 h-40 mb-6">
                <div className="absolute inset-0 rounded-full border-2 border-border/20 group-hover:border-gold-core/40 transition-all duration-500" />
                <div className="absolute -inset-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ boxShadow: "0 0 30px oklch(0.75 0.12 85 / 0.15)" }}
                />
                <img
                  src={d.image}
                  alt={d.name}
                  loading="lazy"
                  className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </div>

              <h3 className="font-display text-lg font-bold text-foreground group-hover:text-gold-champagne transition-colors duration-300 mb-3">
                {d.name}
              </h3>
              <p className="text-sm text-muted-foreground/70 leading-relaxed">
                {d.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
