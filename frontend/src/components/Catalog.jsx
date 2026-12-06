import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal, Eyebrow } from "./Reveal";
import { CareDialog } from "./CareDialog";
import { PlantCard as Card } from "./PlantCard";
import { CATEGORIES, GENERA, PLANTS, STORE, USES, withExtras } from "../data/plants";
import { api } from "../lib/api";
import { isDemo, loadDemoCreatedPlants } from "../lib/admin";

export const Catalog = () => {
  const [cat, setCat] = useState("todas");
  const [use, setUse] = useState("todos");
  const [genus, setGenus] = useState(null);
  const [plants, setPlants] = useState(PLANTS.map(withExtras));
  const [care, setCare] = useState(null);
  const [visibleCount, setVisibleCount] = useState(16);
  useEffect(() => {
    // Plantas criadas no painel em modo demonstração: ficam só neste
    // navegador, mas aparecem no catálogo da prévia para o dono conferir.
    const demoCreated = () =>
      isDemo() ? loadDemoCreatedPlants().map((p) => withExtras(p, p.img)) : [];
    api.get("/plants").then((r) => {
      if (!Array.isArray(r.data)) return;
      const savedById = new Map(r.data.map((p) => [p.id, p]));
      const curatedIds = new Set(PLANTS.map((p) => p.id));
      const curated = PLANTS.map((p) => {
        const saved = savedById.get(p.id);
        return withExtras(saved ? { ...p, available: saved.available ?? p.available, stock: saved.stock ?? p.stock } : p, saved?.img);
      });
      const additions = r.data.filter((p) => !curatedIds.has(p.id)).map(withExtras);
      const seen = new Set([...curated, ...additions].map((p) => p.id));
      const created = demoCreated().filter((p) => !seen.has(p.id));
      setPlants([...curated, ...additions, ...created]);
    }).catch(() => {
      if (isDemo()) setPlants([...PLANTS.map(withExtras), ...demoCreated()]);
    });
  }, []);
  useEffect(() => {
    const on = (e) => { setCat(e.detail); setGenus(null); };
    window.addEventListener("pick-cat", on);
    return () => window.removeEventListener("pick-cat", on);
  }, []);
  useEffect(() => {
    const onGenus = (e) => { setGenus(e.detail); setCat("todas"); setUse("todos"); };
    window.addEventListener("pick-genus", onGenus);
    return () => window.removeEventListener("pick-genus", onGenus);
  }, []);
  useEffect(() => { setVisibleCount(16); }, [cat, use, genus]);
  const byGenus = genus ? plants.filter((p) => p.genus === genus) : plants;
  const byCat = cat === "todas" ? byGenus : cat === "variegadas" ? byGenus.filter((p) => p.variegated) : byGenus.filter((p) => p.cat === cat);
  const genusLabel = genus ? (GENERA.find((g) => g.id === genus) || {}).label || genus : "";
  const list = use === "todos" ? byCat : byCat.filter((p) => p.use === use);
  const visible = list.slice(0, visibleCount);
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
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-3 sm:gap-x-5 gap-y-6 sm:gap-y-12">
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
            <button key={c.id} data-testid={`category-tab-${c.id}`} onClick={() => { setCat(c.id); setGenus(null); }}
              className={`relative shrink-0 h-11 px-5 rounded-full text-sm font-semibold border transition-colors duration-300 ${cat === c.id ? "text-white border-forest" : "text-forest border-tan/60 bg-white/80 hover:border-vivo"}`}>
              {cat === c.id && <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-forest" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span className="relative">{c.label}</span>
            </button>
          ))}
        </div>
        {genus && (
          <div className="mb-8 -mt-6">
            <button onClick={() => setGenus(null)}
              className="inline-flex items-center gap-2 rounded-full bg-forest text-white pl-4 pr-3 h-10 text-sm font-semibold hover:bg-vivo transition-colors">
              Gênero: {genusLabel} <span className="text-white/70">✕ Limpar</span>
            </button>
          </div>
        )}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-12 -mx-5 px-5 sm:mx-0 sm:px-0">
          {[{ id: "todos", label: "Todos os usos" }, ...USES].map((c) => (
            <button key={c.id} data-testid={`use-tab-${c.id}`} onClick={() => setUse(c.id)}
              className={`shrink-0 h-9 px-4 rounded-full text-[13px] font-semibold border transition-colors duration-300 ${use === c.id ? "bg-vivo text-white border-vivo" : "text-forest border-tan/60 bg-white/80 hover:border-vivo"}`}>
              {c.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-3 sm:gap-x-5 gap-y-6 sm:gap-y-12">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => <Card key={p.id} p={p} i={i} onCare={setCare} eager={i < 4} />)}
          </AnimatePresence>
        </div>
        {visibleCount < list.length && (
          <div className="mt-12 text-center">
            <p className="text-sm text-forest/60 mb-4">Mostrando {visible.length} de {list.length} plantas</p>
            <button onClick={() => setVisibleCount((n) => n + 16)}
              className="h-12 px-8 rounded-full bg-forest text-white text-sm font-semibold hover:bg-vivo transition-colors">
              Ver mais plantas
            </button>
          </div>
        )}
      </div>
      <CareDialog plant={care} onClose={() => setCare(null)} />
    </section>
  );
};
