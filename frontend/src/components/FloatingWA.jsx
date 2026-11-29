import { motion } from "framer-motion";
import { WhatsIcon } from "./Icons";
import { waLink } from "../data/plants";

export const FloatingWA = () => (
  <motion.a data-testid="floating-whatsapp-btn" href={waLink()} target="_blank" rel="noreferrer" aria-label="Fale no WhatsApp"
    initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 1.6, type: "spring", stiffness: 220, damping: 16 }}
    whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.92 }}
    className="fixed bottom-5 right-5 z-50 grid place-items-center w-16 h-16 rounded-full bg-[#25D366] text-white shadow-[0_18px_40px_-10px_rgba(37,211,102,0.8)]">
    <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
    <WhatsIcon className="w-8 h-8 relative" />
  </motion.a>
);
