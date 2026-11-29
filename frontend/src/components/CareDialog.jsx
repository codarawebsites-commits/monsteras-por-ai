import { Sun, Droplets, Leaf, MapPin } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";
import { WhatsIcon } from "./Icons";
import { waLink, STORE } from "../data/plants";
import { imgSrc } from "../lib/api";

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
  return (
    <Dialog open={!!plant} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent data-lenis-prevent data-testid="care-dialog" className="max-w-2xl p-0 overflow-hidden rounded-[28px] border-0 bg-white max-h-[90vh] overflow-y-auto">
        {plant && (
          <div className="grid sm:grid-cols-[0.9fr_1.1fr]">
            <div className="relative h-56 sm:h-auto bg-mint">
              <img src={imgSrc(plant.img)} alt={plant.name} className="absolute inset-0 w-full h-full object-cover" />
            </div>
            <div className="p-6 sm:p-8 font-body">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-emerald-700">Guia de cuidados</p>
              <DialogTitle className="font-display text-forest text-3xl font-normal leading-tight mt-2">{plant.name}</DialogTitle>
              {plant.popular && <p className="font-display italic text-brown text-lg">({plant.popular})</p>}
              {plant.summary && <p className="text-forest/80 text-sm mt-3 leading-relaxed">{plant.summary}</p>}
              <DialogDescription className="sr-only">Dicas de luz e rega para {plant.name}</DialogDescription>
              <div className="mt-6 space-y-3">
                <Row testid="care-light" icon={Sun} label="Luz" text={plant.light} />
                <Row testid="care-water" icon={Droplets} label="Rega" text={plant.water ?? plant.care} />
                <Row testid="care-tips" icon={Leaf} label="Dica da casa" text={plant.tips} />
              </div>
              <a data-testid="care-order-btn" href={waLink(plant.name, sold, plant.rare)} target="_blank" rel="noreferrer"
                className="mt-6 flex items-center justify-center gap-2 h-12 rounded-full bg-vivo text-white text-sm font-semibold hover:bg-forest transition-colors duration-300">
                <WhatsIcon className="w-4 h-4" /> {sold ? "Avisar quando chegar" : "Quero essa!"}
              </a>
              <p data-testid="care-pickup" className="mt-3 flex items-center justify-center gap-1.5 text-xs text-brown"><MapPin className="w-3.5 h-3.5" />{STORE.pickup}</p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
