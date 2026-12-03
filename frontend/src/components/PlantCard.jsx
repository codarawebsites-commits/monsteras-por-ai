import { motion } from "framer-motion";
import { Sun, Droplets, BookOpen, Gem, Sparkles, Star, Flame, Crown } from "lucide-react";
import { WhatsIcon } from "./Icons";
import { waLink } from "../data/plants";
import { imgSrc } from "../lib/api";

const Chip = ({ children, className = "", testid }) => (
  <span data-testid={testid} className={`rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-widest flex items-center gap-1 ${className}`}>{children}</span>
);

export const PlantCard = ({ p, i, onCare }) => {
  const sold = p.available === false;
  const low = !sold && typeof p.stock === "number" && p.stock > 0 && p.stock <= 5;
  return (
    <motion.article layout data-testid={`plant-card-${p.id}`} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.6, delay: Math.min(i, 8) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-[24px] border border-tan/40 bg-white/95 shadow-[0_18px_42px_-30px_rgba(32,62,52,0.48)] transition-transform duration-500 hover:-translate-y-1">
      <div className="relative aspect-[4/5] overflow-hidden bg-sand">
        <img src={imgSrc(p.img)} alt={p.name} loading="lazy" className={`w-full h-full object-cover object-center transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04] ${sold ? "grayscale-[60%] opacity-80" : ""}`} />
        <div className="absolute top-4 inset-x-4 flex flex-wrap gap-1.5">
          {p.featured && <Chip testid={`featured-badge-${p.id}`} className="bg-forest text-lime"><Crown className="w-3 h-3" />Destaque</Chip>}
          {p.novidade && <Chip testid={`novidade-badge-${p.id}`} className="bg-[#f5a623] text-white shadow-lg animate-pulse"><Star className="w-3 h-3 fill-white" />Novidade</Chip>}
          <Chip className="bg-white/90 backdrop-blur text-forest">{p.tag || "Muda"}</Chip>
          {p.rare && <Chip testid={`rare-badge-${p.id}`} className="bg-brown text-white"><Gem className="w-3 h-3" />Rara</Chip>}
          {p.variegated && <Chip testid={`var-badge-${p.id}`} className="bg-pink text-forest"><Sparkles className="w-3 h-3" />Variegada</Chip>}
          {sold && <Chip testid={`sold-badge-${p.id}`} className="bg-forest text-white">Esgotada</Chip>}
        </div>
      </div>
      <div className="flex-1 flex flex-col p-5">
        <h3 className="font-display text-forest text-2xl leading-tight">{p.name}</h3>
        {p.popular && <p data-testid={`popular-${p.id}`} className="font-display italic text-brown text-base mt-0.5">({p.popular})</p>}
        {p.summary && <p className="text-sm text-forest/80 mt-3 leading-relaxed">{p.summary}</p>}
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-forest/75">
          <span className="flex items-center gap-1.5"><Sun className="w-4 h-4 text-tan-dark" />{p.light}</span>
          <span className="flex items-center gap-1.5"><Droplets className="w-4 h-4 text-vivo" />{p.water ?? p.care}</span>
        </div>
        {low && (
          <p data-testid={`stock-${p.id}`} className="mt-3 inline-flex items-center gap-1.5 self-start rounded-full bg-[#fdecec] text-[#c0392b] px-3 py-1 text-[13px] font-semibold">
            <Flame className="w-3.5 h-3.5" /> Últimas unidades: restam {p.stock} muda{p.stock > 1 ? "s" : ""}!
          </p>
        )}
        <p className="mt-2 text-[12px] text-forest/55 flex items-center gap-1.5"><WhatsIcon className="w-3.5 h-3.5" /> Valor sob consulta pelo WhatsApp</p>
        <div className="mt-auto pt-4 flex items-center gap-2">
          <a data-testid={`order-btn-${p.id}`} href={waLink(p.name, sold, p.rare)} target="_blank" rel="noreferrer"
            className={`flex-1 flex items-center justify-center gap-2 h-11 rounded-full text-white text-sm font-semibold transition-colors duration-300 ${sold ? "bg-brown hover:bg-forest" : "bg-vivo hover:bg-forest"}`}>
            <WhatsIcon className="w-4 h-4" /> {sold ? "Avisar quando chegar" : "Quero essa!"}
          </a>
          <button data-testid={`care-btn-${p.id}`} onClick={() => onCare(p)} aria-label="Guia de cuidados"
            className="flex items-center gap-1.5 h-11 px-4 rounded-full border border-tan/60 bg-sand/60 text-brown text-sm font-semibold hover:bg-sand transition-colors">
            <BookOpen className="w-4 h-4" /> Cuidados
          </button>
        </div>
      </div>
    </motion.article>
  );
};
