import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "@tanstack/react-router";

export function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-deep via-navy-elevated/50 to-navy-deep" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.75_0.12_85/0.1)_0%,transparent_50%)]" />

      <div ref={ref} className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-serif text-gold-champagne/60 tracking-[0.3em] text-sm mb-6 italic">
            YOUR FUTURE STARTS HERE
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Ready to Write Your <span className="text-gold-gradient">Success Story?</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
            Join thousands of students who transformed their aspirations into achievements at Trinity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="group relative px-10 py-4 bg-gold-core text-navy-deep font-semibold tracking-wide rounded-lg overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_40px_oklch(0.75_0.12_85/0.3)]"
            >
              <span className="relative z-10">Start Your Application</span>
              <div className="absolute inset-0 bg-gradient-to-r from-gold-champagne to-gold-core opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
            <Link
              to="/programs"
              className="px-10 py-4 border border-gold-core/40 text-gold-champagne font-semibold tracking-wide rounded-lg transition-all duration-300 hover:bg-gold-core/10 hover:border-gold-core/60 hover:-translate-y-1"
            >
              View Programs
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
