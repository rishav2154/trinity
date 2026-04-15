import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, MessageCircle, Phone, MessagesSquare } from "lucide-react";

const actions = [
  {
    icon: ArrowUp,
    label: "Scroll to top",
    onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }),
    bg: "bg-navy-elevated border border-gold-core/30",
    iconColor: "text-gold-core",
    hoverBg: "hover:bg-gold-core/20",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    href: "https://wa.me/911125090607",
    bg: "bg-[#25D366]",
    iconColor: "text-white",
    hoverBg: "hover:bg-[#1ebe5d]",
  },
  {
    icon: Phone,
    label: "Call us",
    href: "tel:+911125090607",
    bg: "bg-gold-core",
    iconColor: "text-navy-deep",
    hoverBg: "hover:bg-gold-champagne",
  },
  {
    icon: MessagesSquare,
    label: "Chat",
    href: "mailto:info@tips.edu.in",
    bg: "bg-navy-elevated border border-gold-core/30",
    iconColor: "text-gold-core",
    hoverBg: "hover:bg-gold-core/20",
  },
];

export function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 40 }}
          transition={{ duration: 0.4 }}
          className="fixed right-5 bottom-8 z-50 flex flex-col gap-3"
        >
          {actions.map((action, i) => {
            const Icon = action.icon;
            const cls = `h-12 w-12 rounded-full ${action.bg} ${action.hoverBg} flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 cursor-pointer`;

            return (
              <motion.div
                key={action.label}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.08 }}
              >
                {action.href ? (
                  <a href={action.href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={action.label}>
                    <Icon size={20} className={action.iconColor} />
                  </a>
                ) : (
                  <button onClick={action.onClick} className={cls} aria-label={action.label}>
                    <Icon size={20} className={action.iconColor} />
                  </button>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
