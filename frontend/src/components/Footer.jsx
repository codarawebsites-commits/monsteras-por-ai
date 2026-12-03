import { MapPin } from "lucide-react";
import { Reveal } from "./Reveal";
import { Logo } from "./Logo";
import { WhatsIcon, InstaIcon, FacebookIcon } from "./Icons";
import { STORE, waLink } from "../data/plants";

export const Footer = () => (
  <footer id="contato" data-testid="footer-section" className="bg-forest text-white pt-24 pb-10 overflow-hidden">
    <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
      <Reveal>
        <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl tracking-tight leading-[0.92]">
          Vamos deixar a sua<br /><em className="italic text-lime font-light">casa mais verde?</em>
        </h2>
      </Reveal>
      <Reveal delay={0.1} className="mt-12 grid sm:grid-cols-3 gap-4 max-w-5xl">
        <a data-testid="footer-whatsapp-btn" href={waLink()} target="_blank" rel="noreferrer"
          className="group flex items-center gap-4 rounded-[24px] bg-vivo p-6 hover:bg-lime hover:text-forest transition-colors duration-300">
          <WhatsIcon className="w-8 h-8" />
          <span><span className="block font-mono text-[11px] uppercase tracking-widest opacity-90">WhatsApp</span><span className="font-display text-2xl">{STORE.whatsappDisplay}</span></span>
        </a>
        <a data-testid="footer-instagram-btn" href={STORE.instagramUrl} target="_blank" rel="noreferrer"
          className="group flex items-center gap-4 rounded-[24px] border border-white/20 p-6 hover:bg-white hover:text-forest transition-colors duration-300">
          <InstaIcon className="w-8 h-8" />
          <span><span className="block font-mono text-[11px] uppercase tracking-widest opacity-90">Instagram</span><span className="font-display text-2xl">{STORE.instagram}</span></span>
        </a>
        <a data-testid="footer-facebook-btn" href={STORE.facebookUrl} target="_blank" rel="noreferrer"
          className="group flex items-center gap-4 rounded-[24px] bg-[#d8c59a] text-[#3c3325] p-6 hover:bg-white hover:text-forest transition-colors duration-300">
          <FacebookIcon className="w-8 h-8" />
          <span><span className="block font-mono text-[11px] uppercase tracking-widest opacity-90">Facebook</span><span className="font-display text-2xl">Grupo da loja</span></span>
        </a>
      </Reveal>
      <div className="mt-24 pt-8 pb-16 md:pb-0 md:pr-24 border-t border-white/15 flex flex-col md:flex-row gap-6 md:items-center justify-between text-sm text-white/75">
        <Logo light />
        <span data-testid="footer-location" className="flex items-center gap-2"><MapPin className="w-4 h-4 shrink-0 text-lime" /> {STORE.city} · {STORE.pickup}</span>
        <span>© {new Date().getFullYear()} Monsteras por aí</span>
      </div>
      <div className="mt-6 text-center text-xs text-white/60">
        <a href="/creditos-imagens.html" className="underline underline-offset-4 hover:text-white">Créditos das imagens botânicas</a>
      </div>
    </div>
  </footer>
);
