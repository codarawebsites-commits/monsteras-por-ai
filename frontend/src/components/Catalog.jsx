import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Droplets, BookOpen } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { WhatsIcon } from "./Icons";
import { CareDialog } from "./CareDialog";
import { CATEGORIES, PLANTS, waLink } from "../data/plants";
import { api, imgSrc } from "../lib/api";

const Card = ({ p, i, onCare }) => {
  const sold = p.available === false;
  return (
  <motion.article layout data-testid={`plant-card-${p.id}`} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
    className="group flex flex-col">
    <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[24px] bg-mint">
      <img src={imgSrc(p.img)} alt={p.name} loading="lazy" className={`w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110 ${sold ? "grayscale-[60%] opacity-80" : ""}`} />
      <span className="absolute top-[18%] left-4 rounded-full bg-white/90 backdrop-blur px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-forest">{p.tag || "Muda"}</span>
      {sold && <span data-testid={`sold-badge-${p.id}`} className="absolute top-[18%] right-4 rounded-full bg-[#064e3b] px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-white">Esgotada</span>}
      <div className="absolute inset-x-3 bottom-3 translate-y-0 lg:translate-y-[120%] lg:group-hover:translate-y-0 transition-transform duration-500 ease-out">
        <a data-testid={`order-btn-${p.id}`} href={waLink(p.name, sold)} target="_blank" rel="noreferrer"
          className={`flex items-center justify-center gap-2 h-12 rounded-full text-white text-sm font-semibold transition-colors duration-300 ${sold ? "bg-[#064e3b] hover:bg-vivo" : "bg-vivo hover:bg-forest"}`}>
          <WhatsIcon className="w-4 h-4" /> {sold ? "Avisar quando chegar" : "Encomendar muda"}
        </a>
      </div>
    </div>
    <h3 className="font-display text-forest text-2xl mt-5 leading-tight">{p.name}</h3>
    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-forest/70">
      <span className="flex items-center gap-1.5"><Sun className="w-4 h-4 text-vivo" />{p.light}</span>
      <span className="flex items-center gap-1.5"><Droplets className="w-4 h-4 text-vivo" />{p.water ?? p.care}</span>
    </div>
    <div className="mt-3 flex items-center justify-between gap-3">
      <p className="font-mono text-[12px] uppercase tracking-widest text-emerald-700">{sold ? "Esgotada no momento" : "Valor: consulte"}</p>
      <button data-testid={`care-btn-${p.id}`} onClick={() => onCare(p)}
        className="flex items-center gap-1.5 text-sm font-semibold text-forest underline decoration-[#84cc16] decoration-2 underline-offset-4 hover:text-vivo transition-colors">
        <BookOpen className="w-4 h-4" /> Guia de cuidados
      </button>
    </div>
  </motion.article>
  );
};

export const Catalog = () => {
  const [cat, setCat] = useState("todas");
  const [plants, setPlants] = useState(PLANTS);
  const [care, setCare] = useState(null);
  useEffect(() => {
    api.get("/plants").then((r) => { if (Array.isArray(r.data) && r.data.length) setPlants(r.data); }).catch(() => {});
  }, []);
  useEffect(() => {
    const on = (e) => setCat(e.detail);
    window.addEventListener("pick-cat", on);
    return () => window.removeEventListener("pick-cat", on);
  }, []);
  const list = cat === "todas" ? plants : plants.filter((p) => p.cat === cat);
  const info = CATEGORIES.find((c) => c.id === cat);

  return (
    <section id="catalogo" data-testid="catalog-section" className="bg-white py-24 sm:py-32 rounded-t-[48px] relative">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal className="grid lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <Eyebrow>Catálogo de mudas</Eyebrow>
            <h2 className="font-display text-forest text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.95] mt-5">
              Escolha a sua <em className="italic text-vivo font-light">próxima</em> folha.
            </h2>
          </div>
          <p data-testid="catalog-blurb" className="lg:col-span-5 text-forest/70 text-base lg:text-right">
            {info ? info.blurb : "Todas as mudas são enviadas sob encomenda. Clique em “Encomendar muda” e fale direto com a gente."}
          </p>
        </Reveal>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-12 -mx-5 px-5 sm:mx-0 sm:px-0">
          {[{ id: "todas", label: "Todas" }, ...CATEGORIES].map((c) => (
            <button key={c.id} data-testid={`category-tab-${c.id}`} onClick={() => setCat(c.id)}
              className={`relative shrink-0 h-11 px-5 rounded-full text-sm font-semibold border transition-colors duration-300 ${cat === c.id ? "text-white border-forest" : "text-forest border-forest/15 hover:border-vivo"}`}>
              {cat === c.id && <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-forest" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span className="relative">{c.label}</span>
            </button>
          ))}
        </div>
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => <Card key={p.id} p={p} i={i} onCare={setCare} />)}
          </AnimatePresence>
        </motion.div>
      </div>
      <CareDialog plant={care} onClose={() => setCare(null)} />
    </section>
  );
};
