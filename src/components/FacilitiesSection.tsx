import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import facilityCampus from "@/assets/facility-campus.jpg";
import facilityMootcourt from "@/assets/facility-mootcourt.jpg";
import facilityVideostudio from "@/assets/facility-videostudio.jpg";
import facilityAudiostudio from "@/assets/facility-audiostudio.jpg";
import facilityLibrary from "@/assets/facility-library.jpg";
import facilityComputerlab from "@/assets/facility-computerlab.jpg";
import facilityAuditorium from "@/assets/facility-auditorium.jpg";

const facilities = [
  { name: "Campus", image: facilityCampus, span: "col-span-2 row-span-2" },
  { name: "Moot Court", image: facilityMootcourt, span: "" },
  { name: "Video Studio", image: facilityVideostudio, span: "" },
  { name: "Audio Studio", image: facilityAudiostudio, span: "" },
  { name: "Library", image: facilityLibrary, span: "" },
  { name: "Computer Lab", image: facilityComputerlab, span: "" },
  { name: "Auditorium", image: facilityAuditorium, span: "" },
];

export function FacilitiesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-navy-deep" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-serif text-gold-core tracking-[0.3em] text-sm mb-4 uppercase">
            Infrastructure
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-4">
            World-Class <span className="text-gold-gradient">Facilities</span>
          </h2>
          <div className="shimmer-divider w-20 mx-auto mt-6" />
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[220px]">
          {facilities.map((f, i) => (
            <motion.div
              key={f.name}
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.6 }}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer ${f.span}`}
            >
              <img
                src={f.image}
                alt={f.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/20 to-transparent" />
              {/* Hover border glow */}
              <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-gold-core/30 transition-all duration-500" />
              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="font-display text-lg md:text-xl font-bold text-foreground group-hover:text-gold-champagne transition-colors duration-300">
                  {f.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
