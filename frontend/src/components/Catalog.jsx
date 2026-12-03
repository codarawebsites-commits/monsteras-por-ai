import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal, Eyebrow } from "./Reveal";
import { CareDialog } from "./CareDialog";
import { PlantCard as Card } from "./PlantCard";
import { CATEGORIES, PLANTS, STORE } from "../data/plants";
import { api } from "../lib/api";

export const Catalog = () => {
  const [cat, setCat] = useState("todas");
  const [plants, setPlants] = useState(PLANTS);
  const [care, setCare] = useState(null);
  useEffect(() => {
    api.get("/plants").then((r) => {
      if (!Array.isArray(r.data)) return;
      const savedById = new Map(r.data.map((p) => [p.id, p]));
      const curatedIds = new Set(PLANTS.map((p) => p.id));
      const curated = PLANTS.map((p) => {
        const saved = savedById.get(p.id);
        return saved ? { ...p, available: saved.available ?? p.available, stock: saved.stock ?? p.stock } : p;
      });
      const additions = r.data.filter((p) => !curatedIds.has(p.id));
      setPlants([...curated, ...additions]);
    }).catch(() => {});
  }, []);
  useEffect(() => {
    const on = (e) => setCat(e.detail);
    window.addEventListener("pick-cat", on);
    return () => window.removeEventListener("pick-cat", on);
  }, []);
  const list = cat === "todas" ? plants : cat === "variegadas" ? plants.filter((p) => p.variegated) : plants.filter((p) => p.cat === cat);
  const info = CATEGORIES.find((c) => c.id === cat);
  const featured = plants.filter((p) => p.featured);

  return (
    <section id="catalogo" data-testid="catalog-section" className="bg-white/70 backdrop-blur-[2px] py-24 sm:py-32 rounded-t-[48px] relative">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        {featured.length > 0 && (
          <Reveal className="mb-20" data-testid="featured-section">
            <div className="flex items-center gap-3 mb-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-brown">★ Destaques da semana</span>
              <span className="h-px flex-1 bg-tan/50" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-12">
              {featured.slice(0, 4).map((p, i) => <Card key={p.id} p={p} i={i} onCare={setCare} />)}
            </div>
          </Reveal>
        )}
        <Reveal className="grid lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <Eyebrow>Catálogo de mudas</Eyebrow>
            <h2 className="font-display text-forest text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.95] mt-5">
              Escolha a sua <em className="italic text-vivo font-light">próxima</em> folha.
            </h2>
          </div>
          <p data-testid="catalog-blurb" className="lg:col-span-5 text-forest/70 text-base lg:text-right">
            <>
              {info ? info.blurb : "Veja as plantas da nossa coleção e consulte disponibilidade, tamanho e valor pelo WhatsApp."}
              <span className="mt-4 block rounded-2xl bg-sage/60 px-4 py-3 text-left text-sm text-forest">
                {STORE.delivery}
              </span>
            </>
          </p>
        </Reveal>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-12 -mx-5 px-5 sm:mx-0 sm:px-0">
          {[{ id: "todas", label: "Todas" }, ...CATEGORIES].map((c) => (
            <button key={c.id} data-testid={`category-tab-${c.id}`} onClick={() => setCat(c.id)}
              className={`relative shrink-0 h-11 px-5 rounded-full text-sm font-semibold border transition-colors duration-300 ${cat === c.id ? "text-white border-forest" : "text-forest border-tan/60 bg-white/80 hover:border-vivo"}`}>
              {cat === c.id && <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-forest" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span className="relative">{c.label}</span>
            </button>
          ))}
        </div>
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-12">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => <Card key={p.id} p={p} i={i} onCare={setCare} />)}
          </AnimatePresence>
        </motion.div>
      </div>
      <CareDialog plant={care} onClose={() => setCare(null)} />
    </section>
  );
};
