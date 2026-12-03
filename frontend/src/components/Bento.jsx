import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { IMG, PLANTS, STORE } from "../data/plants";
import { InstaIcon, FacebookIcon } from "./Icons";
import { scrollToId } from "./SmoothScroll";

const img = (id) => PLANTS.find((p) => p.id === id)?.img;

const Tile = ({ src, title, sub, cat, className, testid }) => (
  <motion.button data-testid={testid} onClick={() => { window.dispatchEvent(new CustomEvent("pick-cat", { detail: cat })); scrollToId("catalogo"); }}
    whileHover="hover" className={`group relative overflow-hidden rounded-[28px] bg-forest text-left min-h-[260px] ${className}`}>
    <motion.img variants={{ hover: { scale: 1.08 } }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      src={src} alt={title} className="absolute inset-0 w-full h-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-[#203c32]/95 via-[#203c32]/35 to-transparent" />
    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 flex items-end justify-between gap-4 text-white">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-lime">{sub}</p>
        <h3 className="font-display text-3xl sm:text-4xl leading-none mt-2">{title}</h3>
      </div>
      <span className="grid place-items-center shrink-0 w-12 h-12 rounded-full bg-white text-forest transition-transform duration-500 group-hover:rotate-45 group-hover:bg-lime">
        <ArrowUpRight className="w-5 h-5" />
      </span>
    </div>
  </motion.button>
);

export const Bento = () => (
  <section id="banners" data-testid="bento-section" className="pt-28 sm:pt-36 pb-20 relative">
    <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
      <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div>
          <Eyebrow>Coleções da estação</Eyebrow>
          <h2 className="font-display text-forest text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.95] mt-5">
            Um jardim de <em className="italic text-vivo font-light">folhas</em>,<br />escolhido à mão.
          </h2>
        </div>
        <p className="max-w-sm text-forest/70 text-base">Toque em uma coleção para ver as mudas disponíveis e encomendar a sua.</p>
      </Reveal>
      <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-[300px_300px] gap-4">
        <Reveal className="md:col-span-2 md:row-span-2 h-full"><Tile testid="bento-monsteras" cat="monsteras" src={IMG.heroLeaf} sub="01 · Coleção" title="Monsteras" className="w-full h-full min-h-[420px]" /></Reveal>
        <Reveal delay={0.08} className="md:col-span-1 h-full"><Tile testid="bento-anthurios" cat="anthurios" src={img("a-pentaphyllum")} sub="02" title="Anthurios" className="w-full h-full" /></Reveal>
        <Reveal delay={0.16} className="md:col-span-1 h-full">
          <div data-testid="bento-claim" className="h-full min-h-[260px] rounded-[28px] bg-[#d8c59a] p-7 flex flex-col justify-between">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#4a2f1a]">Entrega local em Goiatuba</p>
            <p className="font-display text-[#3b2414] text-3xl leading-[1.05]">Cada muda sai com <em className="italic">guia de cuidados</em> do nosso jeito.</p>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-1 h-full"><Tile testid="bento-outras" cat="outras" src={img("o-comigo-ninguem-pode")} sub="03" title="Outras folhagens" className="w-full h-full" /></Reveal>
        <Reveal delay={0.18} className="md:col-span-1 h-full"><Tile testid="bento-philodendros" cat="philodendros" src={IMG.philo} sub="04" title="Philodendros" className="w-full h-full" /></Reveal>
      </div>
      <Reveal delay={0.08} className="mt-4">
        <button data-testid="bento-variegadas-banner" onClick={() => { window.dispatchEvent(new CustomEvent("pick-cat", { detail: "variegadas" })); scrollToId("catalogo"); }}
          className="group relative w-full overflow-hidden rounded-[32px] min-h-[300px] text-left">
          <img src={IMG.variegada} alt="Epipremnum Pinnatum Variegata" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#203c32]/95 via-[#203c32]/70 to-transparent" />
          <div className="relative z-[1] max-w-xl p-8 sm:p-12 text-white">
            <span className="inline-flex items-center gap-2 rounded-full bg-pink/90 text-forest px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.25em]"><Sparkles className="w-3.5 h-3.5" /> Edição rara</span>
            <h3 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.95] mt-5">Variegadas</h3>
            <p className="mt-4 text-white/85 text-base sm:text-lg max-w-md">Folhas pintadas de branco, creme e rosa — as joias mais raras e cobiçadas da nossa coleção.</p>
            <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-lime text-forest font-semibold px-6 h-12 text-sm transition-transform duration-500 group-hover:gap-3">
              Ver variegadas <ArrowUpRight className="w-5 h-5 transition-transform duration-500 group-hover:rotate-45" />
            </span>
          </div>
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
