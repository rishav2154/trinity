import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const companies = [
  "Google", "Microsoft", "Amazon", "Deloitte", "EY", "KPMG",
  "Wipro", "Infosys", "TCS", "HCL", "Accenture", "IBM",
  "Capgemini", "Cognizant", "Tech Mahindra", "Genpact",
];

export function PlacementsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-navy-deep" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-serif text-gold-champagne/60 tracking-[0.3em] text-sm mb-4 italic">
            CAREER PATHWAYS
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Where Our Students <span className="text-gold-gradient">Excel</span>
          </h2>
          <div className="shimmer-divider w-24 mx-auto mt-6" />
        </motion.div>

        {/* Placement stats */}
        <div className="grid grid-cols-3 gap-6 mb-16 max-w-3xl mx-auto">
          {[
            { label: "Highest Package", value: "₹18 LPA" },
            { label: "Average Package", value: "₹6.5 LPA" },
            { label: "Companies Visited", value: "150+" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="text-center p-6 rounded-xl bg-navy-elevated/40 border border-border/20"
            >
              <p className="text-gold-gradient font-display text-2xl md:text-3xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground tracking-wider mt-2 uppercase">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Marquee */}
        <div className="relative overflow-hidden py-8">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-navy-deep to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-navy-deep to-transparent z-10" />
          
          <div className="flex animate-marquee whitespace-nowrap">
            {[...companies, ...companies].map((company, i) => (
              <div
                key={`${company}-${i}`}
                className="mx-4 px-8 py-4 rounded-xl bg-navy-elevated/50 border border-border/20 hover:border-gold-core/30 transition-all duration-300 flex items-center justify-center min-w-[140px] group cursor-pointer"
              >
                <span className="text-sm font-medium text-muted-foreground group-hover:text-gold-champagne transition-colors duration-300 tracking-wide">
                  {company}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
