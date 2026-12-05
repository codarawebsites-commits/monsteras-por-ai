import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { GENERA, IMG, STORE } from "../data/plants";
import { onImgError } from "../lib/api";
import { InstaIcon, FacebookIcon } from "./Icons";
import { scrollToId } from "./SmoothScroll";

// Banner largo estilo Planta Delivery: foto à esquerda, painel verde escuro
// à direita com corte diagonal, nome do gênero e botão "Confira" verde-limão.
// O botão filtra o catálogo para o gênero e rola até ele (evento pick-genus).
const GenusBanner = ({ g, i }) => (
  <Reveal delay={Math.min(i, 6) * 0.05}>
    <motion.button data-testid={`genus-banner-${g.id}`} onClick={() => { window.dispatchEvent(new CustomEvent("pick-genus", { detail: g.id })); scrollToId("catalogo"); }}
      whileHover="hover" className="group flex w-full overflow-hidden rounded-[28px] bg-forest text-left min-h-[150px] sm:min-h-[180px] shadow-[0_18px_42px_-30px_rgba(32,62,52,0.48)]">
      <div className="relative w-[42%] sm:w-[36%] shrink-0 overflow-hidden">
        <motion.img variants={{ hover: { scale: 1.06 } }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          src={g.photo} alt={g.label} onError={onImgError} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
        <span className="absolute bottom-2 right-7 z-10 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white/90">Imagem ilustrativa</span>
      </div>
      <div className="relative flex-1 bg-forest text-white flex flex-col justify-center gap-1 sm:gap-2 py-5 pl-10 sm:pl-14 pr-5 sm:pr-8 -ml-6 sm:-ml-8 [clip-path:polygon(24px_0,100%_0,100%_100%,0_100%)]">
        <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-lime">Gênero</p>
        <h3 className="font-display text-2xl sm:text-4xl leading-none">{g.label}</h3>
        <span className="mt-2 sm:mt-3 inline-flex items-center gap-2 self-start rounded-full bg-[#84cc16] px-4 sm:px-5 h-9 sm:h-10 text-xs sm:text-sm font-semibold text-forest transition-colors duration-300 group-hover:bg-[#65a30d] group-hover:text-white">
          Confira <ArrowRight className="w-4 h-4" />
        </span>
      </div>
    </motion.button>
  </Reveal>
);

export const Bento = () => (
  <section id="banners" data-testid="bento-section" className="pt-28 sm:pt-36 pb-20 relative">
    <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
      <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div>
          <Eyebrow>Coleções</Eyebrow>
          <h2 className="font-display text-forest text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.95] mt-5">
            Compre por <em className="italic text-vivo font-light">gênero</em>.
          </h2>
        </div>
        <p className="max-w-sm text-forest/70 text-base">Toque em um gênero para ver as mudas disponíveis e encomendar a sua.</p>
      </Reveal>
      <div className="flex flex-col gap-4">
        {GENERA.map((g, i) => <GenusBanner key={g.id} g={g} i={i} />)}
      </div>
      <Reveal delay={0.08} className="mt-4">
        <button data-testid="bento-variegadas-banner" onClick={() => { window.dispatchEvent(new CustomEvent("pick-cat", { detail: "variegadas" })); scrollToId("catalogo"); }}
          className="group relative w-full overflow-hidden rounded-[32px] min-h-[300px] text-left">
          <img src={IMG.variegada} alt="Epipremnum Pinnatum Variegata" onError={onImgError} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#203c32]/95 via-[#203c32]/70 to-transparent" />
          <div className="relative z-[1] max-w-xl p-8 sm:p-12 text-white">
            <span className="inline-flex items-center gap-2 rounded-full bg-pink/90 text-forest px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.25em]"><Sparkles className="w-3.5 h-3.5" /> Edição rara</span>
            <h3 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.95] mt-5">Variegadas</h3>
            <p className="mt-4 text-white/85 text-base sm:text-lg max-w-md">Folhas pintadas de branco, creme e rosa — as joias mais raras e cobiçadas da nossa coleção.</p>
            <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-lime text-forest font-semibold px-6 h-12 text-sm transition-transform duration-500 group-hover:gap-3">
              Ver variegadas <ArrowUpRight className="w-5 h-5 transition-transform duration-500 group-hover:rotate-45" />
            </span>
          </div>
          <span className="absolute bottom-2 right-2 z-10 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white/90">Imagem ilustrativa</span>
        </button>
      </Reveal>
      <Reveal delay={0.1} className="mt-4 grid md:grid-cols-2 gap-4">
        <a data-testid="bento-instagram-link" href={STORE.instagramUrl} target="_blank" rel="noreferrer"
          className="group flex items-center justify-between gap-4 rounded-[28px] bg-mint px-7 py-6 border border-vivo/20 hover:bg-forest hover:text-white text-forest transition-colors duration-500">
          <span className="flex items-center gap-4 font-display text-2xl sm:text-3xl"><InstaIcon className="w-7 h-7" /> Novidades em {STORE.instagram}</span>
          <ArrowUpRight className="w-6 h-6 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
        </a>
        <a data-testid="bento-facebook-link" href={STORE.facebookUrl} target="_blank" rel="noreferrer"
          className="group flex items-center justify-between gap-4 rounded-[28px] bg-sand px-7 py-6 border border-tan/50 hover:bg-brown hover:text-white text-[#4a2f1a] transition-colors duration-500">
          <span className="flex items-center gap-4 font-display text-2xl sm:text-3xl"><FacebookIcon className="w-7 h-7" /> Participe do grupo no Facebook</span>
          <ArrowUpRight className="w-6 h-6 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
        </a>
      </Reveal>
    </div>
  </section>
);
