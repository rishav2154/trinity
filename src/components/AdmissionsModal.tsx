import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, GraduationCap, ArrowRight, Sparkles, Zap } from "lucide-react";

export function AdmissionsModal() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", program: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("admissions-modal-dismissed");
    if (dismissed) return;
    const timer = setTimeout(() => setOpen(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setOpen(false);
    sessionStorage.setItem("admissions-modal-dismissed", "1");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(handleClose, 2500);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={handleClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-navy-deep/85 backdrop-blur-xl" />

          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Animated rotating border */}
            <div className="absolute -inset-[2px] rounded-3xl overflow-hidden">
              <motion.div
                className="absolute inset-0"
                style={{
                  background:
                    "conic-gradient(from 0deg, var(--gold-core), transparent, oklch(0.75 0.12 85 / 0.3), transparent, var(--gold-core))",
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
            </div>

            <div className="relative bg-navy-elevated rounded-3xl overflow-hidden">
              {/* Header */}
              <div className="relative px-8 py-10 text-center overflow-hidden bg-gradient-to-br from-gold-core via-gold-dim to-gold-core">
                {/* Mesh gradient overlay */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,oklch(1_0_0/0.15)_0%,transparent_50%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,oklch(1_0_0/0.1)_0%,transparent_40%)]" />

                {/* Floating particles */}
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 rounded-full bg-navy-deep/20"
                    style={{
                      left: `${10 + i * 12}%`,
                      top: `${15 + (i % 4) * 20}%`,
                    }}
                    animate={{ y: [0, -15, 0], opacity: [0.2, 0.6, 0.2] }}
                    transition={{
                      duration: 3 + i * 0.5,
                      repeat: Infinity,
                      delay: i * 0.5,
                    }}
                  />
                ))}

                <button
                  onClick={handleClose}
                  className="absolute top-4 right-4 p-2 rounded-full bg-navy-deep/15 hover:bg-navy-deep/25 transition-colors backdrop-blur-sm"
                >
                  <X className="w-4 h-4 text-navy-deep" />
                </button>

                <div className="relative">
                  <div className="w-20 h-20 rounded-2xl bg-navy-deep/15 backdrop-blur-md flex items-center justify-center mx-auto mb-5 rotate-3">
                    <GraduationCap className="w-10 h-10 text-navy-deep" />
                  </div>
                  <h3 className="font-display text-3xl font-bold text-navy-deep mb-2">
                    Admissions Open
                  </h3>
                  <div className="inline-flex items-center gap-1.5 bg-navy-deep/15 rounded-full px-4 py-1.5 backdrop-blur-sm">
                    <Zap className="w-3 h-3 text-navy-deep" />
                    <span className="text-navy-deep/90 text-xs font-bold">
                      Session 2025-26 • Limited Seats
                    </span>
                  </div>
                </div>
              </div>

              {/* Form */}
              <div className="p-7">
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                      type="text"
                      placeholder="Your Full Name"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, name: e.target.value }))
                      }
                      className="w-full bg-navy-surface/50 border border-border/30 rounded-xl px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold-core/50 focus:border-gold-core/30 transition-all"
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      required
                      value={form.phone}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, phone: e.target.value }))
                      }
                      className="w-full bg-navy-surface/50 border border-border/30 rounded-xl px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold-core/50 focus:border-gold-core/30 transition-all"
                    />
                    <select
                      required
                      value={form.program}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, program: e.target.value }))
                      }
                      className="w-full bg-navy-surface/50 border border-border/30 rounded-xl px-5 py-3.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold-core/50 focus:border-gold-core/30 transition-all"
                    >
                      <option value="">Select Program</option>
                      <option>BBA</option>
                      <option>BCA</option>
                      <option>BJMC</option>
                      <option>B.Com</option>
                      <option>BA LLB</option>
                    </select>
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-gold-core to-gold-dim text-navy-deep py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-500 group relative overflow-hidden hover:shadow-[0_0_30px_oklch(0.75_0.12_85/0.3)]"
                    >
                      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                      <Sparkles className="w-4 h-4 relative" />
                      <span className="relative">Get Free Counselling</span>
                      <ArrowRight className="w-4 h-4 relative group-hover:translate-x-1.5 transition-transform" />
                    </button>
                    <p className="text-center text-[11px] text-muted-foreground">
                      🔒 Your information is 100% secure
                    </p>
                  </form>
                ) : (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-8"
                  >
                    <div className="w-20 h-20 rounded-full bg-emerald-500/15 flex items-center justify-center mx-auto mb-5">
                      <span className="text-4xl">✅</span>
                    </div>
                    <h4 className="font-display text-2xl font-bold text-foreground mb-2">
                      Thank You!
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Our counsellor will call you shortly.
                    </p>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
