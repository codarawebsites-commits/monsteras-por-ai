import { useState } from "react";
import { motion } from "framer-motion";
import { Sun, Droplets, BookOpen, Gem, Star, Flame, Crown, ShoppingBag, Tag } from "lucide-react";
import { toast } from "sonner";
import { WhatsIcon } from "./Icons";
import { waLink, POT_GUIDE_TEXT } from "../data/plants";
import { imgSrc, onImgError } from "../lib/api";
import { brl, sortedVariants, offPct } from "../lib/format";
import { useCart } from "./CartContext";

const Chip = ({ children, className = "", testid }) => (
  <span data-testid={testid} className={`rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-widest flex items-center gap-1 ${className}`}>{children}</span>
);

export const PlantCard = ({ p, i, onCare, eager = false }) => {
  const sold = p.available === false;
  const low = !sold && typeof p.stock === "number" && p.stock > 0 && p.stock <= 5;
  const variants = p.prices ? sortedVariants(p.prices) : [];
  const [variant, setVariant] = useState(variants[0] || null);
  const { addItem, setOpen } = useCart();

  const price = variant ? p.prices[variant] : null;
  const oldPrice = variant && p.oldPrices ? p.oldPrices[variant] : null;
  const off = offPct(oldPrice, price);
  // Preço único (ex.: Ficus R$ 60, Comigo R$ 40): sem seletor de tamanho.
  const singlePrice = variants.length === 1 && variants[0] === "Único";

  const handleAdd = () => {
    if (!variant || price == null) return;
    addItem(p, variant, price);
    toast.success(`${p.name}${variant === "Único" ? "" : ` (${variant})`} no carrinho!`, {
      description: "Toque no carrinho no topo para finalizar.",
      action: { label: "Ver carrinho", onClick: () => setOpen(true) },
    });
  };

  return (
    <motion.article data-testid={`plant-card-${p.id}`} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.6, delay: Math.min(i, 8) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-[18px] sm:rounded-[24px] border border-tan/40 bg-white/95 shadow-[0_18px_42px_-30px_rgba(32,62,52,0.48)] transition-transform duration-500 hover:-translate-y-1">
      <div className="relative aspect-square overflow-hidden bg-mint p-3 sm:p-4">
        <div className="relative w-full h-full overflow-hidden rounded-2xl">
        <img src={imgSrc(p.img)} alt={p.name} onError={onImgError} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" className={`w-full h-full object-cover object-center ${sold ? "grayscale-[60%] opacity-80" : ""}`} />
        <div className="absolute top-2 inset-x-2 flex flex-wrap gap-1 sm:top-4 sm:inset-x-4 sm:gap-1.5">
          {p.featured && <Chip testid={`featured-badge-${p.id}`} className="bg-forest text-lime"><Crown className="w-3 h-3" />Destaque</Chip>}
          {p.novidade && <Chip testid={`novidade-badge-${p.id}`} className="bg-[#f5a623] text-white shadow-lg animate-pulse"><Star className="w-3 h-3 fill-white" />Novidade</Chip>}
          {p.rare && <Chip testid={`rare-badge-${p.id}`} className="bg-brown text-white"><Gem className="w-3 h-3" />Rara</Chip>}
          {off > 0 && <Chip testid={`promo-badge-${p.id}`} className="bg-[#facc15] text-forest font-bold"><Tag className="w-3 h-3" />-{off}% OFF</Chip>}
          {sold && <Chip testid={`sold-badge-${p.id}`} className="bg-forest text-white">Esgotada</Chip>}
        </div>
        <span className="absolute bottom-2 right-2 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white/90">Imagem ilustrativa</span>
        </div>
      </div>
      <div className="flex-1 flex flex-col p-3 sm:p-5">
        <h3 className="font-display text-forest text-base leading-snug sm:text-2xl sm:leading-tight line-clamp-2 min-h-[2.6em] sm:min-h-0">{p.name}</h3>
        {p.popular && <p data-testid={`popular-${p.id}`} className="font-display italic text-brown text-xs sm:text-base mt-0.5">({p.popular})</p>}
        {p.summary && <p className="hidden sm:block text-sm text-forest/80 mt-3 leading-relaxed">{p.summary}</p>}
        <div className="mt-2 sm:mt-3 flex flex-wrap gap-x-3 sm:gap-x-4 gap-y-1 text-[11px] sm:text-[13px] text-forest/75">
          <span className="flex items-center gap-1.5"><Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-tan-dark" />{p.light}</span>
          <span className="flex items-center gap-1.5"><Droplets className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-vivo" />{p.water ?? p.care}</span>
        </div>
        {low && (
          <p data-testid={`stock-${p.id}`} className="mt-3 inline-flex items-center gap-1.5 self-start rounded-full bg-[#fdecec] text-[#c0392b] px-3 py-1 text-[13px] font-semibold">
            <Flame className="w-3.5 h-3.5" /> Últimas unidades: restam {p.stock} muda{p.stock > 1 ? "s" : ""}!
          </p>
        )}

        {variants.length > 0 ? (
          <div className="mt-3 sm:mt-4">
            {!singlePrice && (
              <>
                <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-forest/60 mb-1.5 sm:mb-2">Tamanho da muda</p>
                <div className="flex flex-wrap gap-1.5">
                  {variants.map((v) => (
                    <button key={v} type="button" onClick={() => setVariant(v)} aria-pressed={variant === v}
                      className={`h-8 min-w-9 px-2.5 rounded-full border text-xs font-semibold transition-colors sm:h-9 sm:min-w-11 sm:px-3 sm:text-sm ${variant === v ? "bg-forest text-white border-forest" : "border-tan/60 bg-white text-forest hover:border-vivo"}`}>
                      {v}
                    </button>
                  ))}
                </div>
              </>
            )}
            <div className="mt-2 sm:mt-3 flex items-baseline gap-1.5 sm:gap-2 flex-wrap">
              <span data-testid={`price-${p.id}`} className="font-display text-forest text-xl sm:text-3xl">{brl(price)}</span>
              {oldPrice && <span className="text-forest/50 line-through text-xs sm:text-base">{brl(oldPrice)}</span>}
              {off > 0 && <span className="text-[11px] sm:text-sm font-bold text-[#b45309]">-{off}% hoje</span>}
            </div>
            {p.pot && <p className="mt-1 text-[11px] sm:text-[13px] text-forest/70">Vaso: {p.pot}</p>}
            {p.potGuide && <p className="mt-1 text-[11px] sm:text-[12px] text-forest/55">{POT_GUIDE_TEXT}</p>}
            {p.note && <p className="mt-2 text-[11px] sm:text-[13px] text-forest/70 bg-mint/70 rounded-xl px-3 py-2 leading-relaxed">{p.note}</p>}
          </div>
        ) : (
          <p className="mt-4 text-[12px] text-forest/55 flex items-center gap-1.5"><WhatsIcon className="w-3.5 h-3.5" /> Preço sob consulta pelo WhatsApp</p>
        )}

        <div className="mt-auto pt-3 sm:pt-4 flex items-center gap-1.5 sm:gap-2">
          {variants.length > 0 ? (
            <button data-testid={`add-btn-${p.id}`} onClick={handleAdd} disabled={sold}
              className={`flex-1 flex items-center justify-center gap-1.5 sm:gap-2 h-10 sm:h-11 rounded-full text-white text-[13px] sm:text-sm font-semibold transition-colors duration-300 ${sold ? "bg-brown/60 cursor-not-allowed" : "bg-vivo hover:bg-forest"}`}>
              <ShoppingBag className="w-4 h-4 shrink-0" /> {sold ? "Esgotada" : (<><span className="hidden sm:inline">Adicionar ao carrinho</span><span className="sm:hidden">Adicionar</span></>)}
            </button>
          ) : (
            <a data-testid={`order-btn-${p.id}`} href={waLink(p.name, sold, p.rare)} target="_blank" rel="noreferrer"
              className={`flex-1 flex items-center justify-center gap-1.5 sm:gap-2 h-10 sm:h-11 rounded-full text-white text-[13px] sm:text-sm font-semibold transition-colors duration-300 ${sold ? "bg-brown hover:bg-forest" : "bg-vivo hover:bg-forest"}`}>
              <WhatsIcon className="w-4 h-4 shrink-0" /> {sold ? "Avisar quando chegar" : (<><span className="hidden sm:inline">Consultar no WhatsApp</span><span className="sm:hidden">Consultar</span></>)}
            </a>
          )}
          <button data-testid={`care-btn-${p.id}`} onClick={() => onCare(p)} aria-label="Guia de cuidados"
            className="flex items-center gap-1.5 h-10 sm:h-11 px-3 sm:px-4 rounded-full border border-tan/60 bg-sand/60 text-brown text-[13px] sm:text-sm font-semibold hover:bg-sand transition-colors">
            <BookOpen className="w-4 h-4" /> <span className="hidden sm:inline">Cuidados</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
};
