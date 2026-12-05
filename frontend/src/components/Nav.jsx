import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, ShoppingCart } from "lucide-react";
import { Logo } from "./Logo";
import { WhatsIcon, InstaIcon, FacebookIcon } from "./Icons";
import { STORE, waLink } from "../data/plants";
import { scrollToId } from "./SmoothScroll";
import { useCart } from "./CartContext";

const links = [
  ["catalogo", "Catálogo"],
  ["banners", "Coleções"],
  ["como-encomendar", "Como encomendar"],
  ["contato", "Contato"],
];

export const Nav = () => {
  const [open, setOpen] = useState(false);
  const { count, setOpen: setCartOpen } = useCart();
  const navigate = (id) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
  <motion.header
    initial={{ y: -40, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    className="fixed top-0 inset-x-0 z-50"
  >
    <div className="bg-vivo text-white">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 h-9 flex items-center justify-center gap-2 sm:gap-6 text-[12px] sm:text-[13px] font-semibold overflow-hidden whitespace-nowrap">
        <span>Frete grátis em Goiatuba</span>
        <span className="hidden sm:inline opacity-60">•</span>
        <span className="hidden sm:inline">Pagamento via Pix pelo WhatsApp</span>
        <span className="hidden md:inline opacity-60">•</span>
        <span className="hidden md:inline">Retirada grátis em Goiatuba</span>
      </div>
    </div>
    <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8 pt-4">
      <nav className="flex items-center justify-between rounded-full bg-[#f5f2e9]/85 backdrop-blur-xl border border-tan/40 pl-4 pr-2 py-2 shadow-[0_8px_30px_-12px_rgba(32,60,50,0.22)]">
        <Logo />
        <ul className="hidden lg:flex items-center gap-8 text-sm text-forest/80">
          {links.map(([id, label]) => (
            <li key={id}>
              <button data-testid={`nav-link-${id}`} onClick={() => navigate(id)} className="hover:text-vivo transition-colors duration-300">
                {label}
              </button>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button data-testid="nav-menu-toggle" type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open}
            className="lg:hidden grid place-items-center w-10 h-10 rounded-full border border-tan/60 text-forest hover:bg-sand transition-colors duration-300">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <a data-testid="nav-facebook-btn" href={STORE.facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook"
            className="hidden sm:grid place-items-center w-10 h-10 rounded-full border border-tan/60 text-brown hover:bg-sand transition-colors duration-300">
            <FacebookIcon />
          </a>
          <a data-testid="nav-instagram-btn" href={STORE.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram"
            className="hidden sm:grid place-items-center w-10 h-10 rounded-full border border-tan/60 text-brown hover:bg-sand transition-colors duration-300">
            <InstaIcon />
          </a>
          <a data-testid="nav-whatsapp-btn" href={waLink()} target="_blank" rel="noreferrer"
            className="flex items-center gap-2 rounded-full bg-vivo text-white pl-3 pr-4 h-10 text-sm font-semibold hover:bg-forest transition-colors duration-300">
            <WhatsIcon className="w-4 h-4" /> <span className="hidden sm:inline">Encomendar mudas</span><span className="sm:hidden">Encomendar</span>
          </a>
          <button data-testid="nav-cart-btn" onClick={() => setCartOpen(true)} aria-label="Abrir carrinho"
            className="relative grid place-items-center w-10 h-10 rounded-full bg-forest text-white hover:bg-vivo transition-colors duration-300">
            <ShoppingCart className="w-5 h-5" />
            {count > 0 && <span className="absolute -top-1 -right-1 grid place-items-center min-w-5 h-5 px-1 rounded-full bg-vivo text-white text-[11px] font-bold">{count}</span>}
          </button>
        </div>
      </nav>
      {open && (
        <div data-testid="mobile-nav-menu" className="absolute top-[calc(100%+0.5rem)] inset-x-4 sm:inset-x-8 rounded-[24px] border border-tan/40 bg-paper/95 p-3 shadow-[0_18px_50px_-28px_rgba(32,60,50,0.4)] backdrop-blur-xl lg:hidden">
          <ul className="grid gap-1">
            {links.map(([id, label]) => (
              <li key={id}>
                <button data-testid={`mobile-nav-link-${id}`} onClick={() => navigate(id)} className="w-full rounded-2xl px-4 py-3 text-left text-sm font-semibold text-forest hover:bg-sage/60 transition-colors">
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  </motion.header>
  );
};
