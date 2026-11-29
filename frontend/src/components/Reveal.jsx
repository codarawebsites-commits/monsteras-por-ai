import { motion } from "framer-motion";

export const Reveal = ({ children, delay = 0, className = "", y = 40 }) => (
  <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}>
    {children}
  </motion.div>
);

export const Eyebrow = ({ children, light }) => (
  <p className={`font-mono text-xs uppercase tracking-[0.3em] flex items-center gap-3 ${light ? "text-lime" : "text-emerald-700"}`}>
    <span className={`w-10 h-px ${light ? "bg-lime" : "bg-vivo"}`} /> {children}
  </p>
);
