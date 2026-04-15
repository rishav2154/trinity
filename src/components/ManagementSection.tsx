import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import founderImg from "@/assets/mgmt-founder.png";
import chairmanImg from "@/assets/image1.png";
import viceChairImg from "@/assets/image2.png";
import directorImg from "@/assets/image11.png";
import principalImg from "@/assets/image.png";

const leaders = [
  {
    name: "Late Sh. O.P. Tandon",
    role: "FOUNDER",
    image: founderImg,
    quote: "Shri O.P. Tandon was a man who had a vision in mind, a noble vision to secure the future of the children of this country by doing his bit.",
    featured: true,
  },
  {
    name: "Dr. R.K. Tandon",
    role: "CHAIRMAN",
    image: chairmanImg,
    quote: "In an era of stiff competition, success can only be achieved if one makes the right kind of endeavor at the right time and in the right direction.",
  },
  {
    name: "Dr. Reema Tandon",
    role: "VICE CHAIRPERSON",
    image: viceChairImg,
    quote: "It gives me immense pleasure to appreciate your decision to focus on Trinity Institute of Professional Studies pursuing higher studies professionally.",
  },
  {
    name: "Prof.(Dr.) Ashutosh Agarwal",
    role: "DIRECTOR",
    image: directorImg,
    quote: "We at TIPS believe that education is not just an act of acquiring knowledge but learning skills to lead life and form a wholesome personality.",
  },
  {
    name: "Dr. Shashi Bala",
    role: "PRINCIPAL",
    image: principalImg,
    quote: "It gives me immense pleasure to introduce TIPS as a leading Law School in Delhi providing multi-disciplinary teaching and research opportunities.",
  },
];

function LeaderCard({ leader, index }: { leader: typeof leaders[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.7 }}
      className={`group relative rounded-2xl overflow-hidden bg-navy-elevated/60 border border-border/20 hover:border-gold-core/30 transition-all duration-500 ${
        leader.featured ? "md:row-span-2" : ""
      }`}
    >
      {/* Image */}
      <div className={`relative overflow-hidden ${leader.featured ? "h-64 md:h-80" : "h-52"}`}>
        <img
          src={leader.image}
          alt={leader.name}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-elevated via-navy-elevated/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-display text-xl font-bold text-gold-core mb-1">{leader.name}</h3>
        <p className="text-[11px] tracking-[0.2em] text-muted-foreground font-semibold mb-4">{leader.role}</p>
        <p className="text-sm text-muted-foreground/80 leading-relaxed line-clamp-3">{leader.quote}</p>
        <button className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold-core/70 hover:text-gold-core transition-colors group/btn">
          READ MORE
          <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
}

export function ManagementSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-deep via-navy-elevated/15 to-navy-deep" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-serif text-gold-core tracking-[0.3em] text-sm mb-4 uppercase">
            Our Leadership
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-4">
            <span className="text-gold-gradient">Management</span>
          </h2>
          <div className="shimmer-divider w-20 mx-auto mt-6" />
        </motion.div>

        {/* Grid: Founder large on left, 2x2 grid on right */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {leaders.map((leader, i) => (
            <LeaderCard key={leader.name} leader={leader} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
