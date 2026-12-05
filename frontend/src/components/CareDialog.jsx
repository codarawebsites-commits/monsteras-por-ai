import { useState } from "react";
import { Sun, Droplets, Leaf, MapPin, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";
import { WhatsIcon } from "./Icons";
import { waLink, STORE } from "../data/plants";
import { imgSrc, onImgError } from "../lib/api";
import { brl, sortedVariants, offPct } from "../lib/format";
import { useCart } from "./CartContext";

const Row = ({ icon: Icon, label, text, testid }) => (
  <div data-testid={testid} className="flex gap-4 rounded-2xl bg-sand/60 p-4">
    <span className="grid place-items-center shrink-0 w-10 h-10 rounded-full bg-white text-brown"><Icon className="w-5 h-5" /></span>
    <div>
      <p className="font-mono text-[11px] uppercase tracking-widest text-brown">{label}</p>
      <p className="text-forest mt-1 leading-relaxed">{text || "Orientamos você pelo WhatsApp."}</p>
    </div>
  </div>
);

export const CareDialog = ({ plant, onClose }) => {
  const sold = plant && plant.available === false;
  const variants = plant && plant.prices ? sortedVariants(plant.prices) : [];
  const [picked, setPicked] = useState(null);
  const variant = picked && variants.includes(picked) ? picked : variants[0] || null;
  const price = variant ? plant.prices[variant] : null;
  const oldPrice = variant && plant.oldPrices ? plant.oldPrices[variant] : null;
  const off = offPct(oldPrice, price);
  // Preço único (ex.: Ficus R$ 60, Comigo R$ 40): sem seletor de tamanho.
  const singlePrice = variants.length === 1 && variants[0] === "Único";
  const { addItem, setOpen } = useCart();

  const handleAdd = () => {
    if (!variant || price == null) return;
    addItem(plant, variant, price);
    toast.success(`${plant.name}${variant === "Único" ? "" : ` (${variant})`} no carrinho!`, {
      description: "Toque no carrinho no topo para finalizar.",
      action: { label: "Ver carrinho", onClick: () => setOpen(true) },
    });
  };
  return (
    <Dialog open={!!plant} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent data-lenis-prevent data-testid="care-dialog" className="max-w-2xl p-0 overflow-hidden rounded-[28px] border-0 bg-white max-h-[90vh] overflow-y-auto">
        {plant && (
          <div className="grid sm:grid-cols-[0.9fr_1.1fr]">
            <div className="relative h-56 sm:h-auto bg-mint">
              <img src={imgSrc(plant.img)} alt={plant.name} onError={onImgError} className="absolute inset-0 w-full h-full object-cover" />
              <span className="absolute bottom-2 right-2 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white/90">Imagem ilustrativa</span>
            </div>
            <div className="p-6 sm:p-8 font-body">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-emerald-700">Guia de cuidados</p>
              <DialogTitle className="font-display text-forest text-3xl font-normal leading-tight mt-2">{plant.name}</DialogTitle>
              {plant.popular && <p className="font-display italic text-brown text-lg">({plant.popular})</p>}
              {plant.summary && <p className="text-forest/80 text-sm mt-3 leading-relaxed">{plant.summary}</p>}
              {plant.note && <p className="text-forest/70 text-sm mt-3 leading-relaxed bg-mint/70 rounded-xl px-3 py-2">{plant.note}</p>}
              <DialogDescription className="sr-only">Dicas de luz e rega para {plant.name}</DialogDescription>
              <div className="mt-6 space-y-3">
                <Row testid="care-light" icon={Sun} label="Luz" text={plant.light} />
                <Row testid="care-water" icon={Droplets} label="Rega" text={plant.water ?? plant.care} />
                <Row testid="care-tips" icon={Leaf} label="Dica da casa" text={plant.tips} />
              </div>
              {variants.length > 0 && (
                <div className="mt-5">
                  {!singlePrice && (
                    <>
                      <p className="font-mono text-[11px] uppercase tracking-widest text-forest/60 mb-2">Tamanho da muda</p>
                      <div className="flex flex-wrap gap-1.5">
                        {variants.map((v) => (
                          <button key={v} type="button" onClick={() => setPicked(v)}
                            className={`h-9 min-w-11 px-3 rounded-full border text-sm font-semibold transition-colors ${variant === v ? "bg-forest text-white border-forest" : "border-tan/60 bg-white text-forest hover:border-vivo"}`}>
                            {v}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                  <div className="mt-3 flex items-baseline gap-2 flex-wrap">
                    <span className="font-display text-forest text-3xl">{brl(price)}</span>
                    {oldPrice && <span className="text-forest/50 line-through">{brl(oldPrice)}</span>}
                    {off > 0 && <span className="text-sm font-bold text-[#b45309]">-{off}% hoje</span>}
                  </div>
                </div>
              )}
              {variants.length > 0 ? (
                <button data-testid="care-add-btn" onClick={handleAdd} disabled={sold}
                  className={`mt-6 flex items-center justify-center gap-2 h-12 w-full rounded-full text-white text-sm font-semibold transition-colors duration-300 ${sold ? "bg-brown/60 cursor-not-allowed" : "bg-vivo hover:bg-forest"}`}>
                  <ShoppingBag className="w-4 h-4" /> {sold ? "Esgotada" : "Adicionar ao carrinho"}
                </button>
              ) : (
                <a data-testid="care-order-btn" href={waLink(plant.name, sold, plant.rare)} target="_blank" rel="noreferrer"
                  className="mt-6 flex items-center justify-center gap-2 h-12 rounded-full bg-vivo text-white text-sm font-semibold hover:bg-forest transition-colors duration-300">
                  <WhatsIcon className="w-4 h-4" /> {sold ? "Avisar quando chegar" : "Quero essa!"}
                </a>
              )}
              {variants.length > 0 && (
                <a href={waLink(plant.name, sold, plant.rare)} target="_blank" rel="noreferrer"
                  className="mt-3 flex items-center justify-center gap-2 text-sm text-forest/70 hover:text-vivo transition-colors">
                  <WhatsIcon className="w-4 h-4" /> Prefere pedir direto? Chame no WhatsApp
                </a>
              )}
              <p data-testid="care-pickup" className="mt-3 flex items-center justify-center gap-1.5 text-xs text-brown"><MapPin className="w-3.5 h-3.5" />{STORE.pickup}</p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
