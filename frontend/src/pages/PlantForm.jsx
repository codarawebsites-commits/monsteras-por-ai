import { useRef, useState } from "react";
import { Loader2, Check, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "../components/ui/dialog";
import { CATEGORIES, GENERA, genusOf } from "../data/plants";
import { errMsg, imgSrc, onImgError } from "../lib/api";
import { savePlant, createPlant, uploadPhoto, isDemo } from "../lib/admin";
import { LOCAL_PHOTOS } from "../lib/localPhotos";

const input = "w-full rounded-xl border border-[#203c32]/15 bg-white px-4 py-3 text-forest text-sm outline-none focus:border-[#61785d] transition-colors";
const CATS = CATEGORIES.filter((c) => c.id !== "variegadas");
const ADD_SIZES = ["P", "M", "G", "GG", "Único", "Cuia", "Tutor", "Tutor G"];

// Gênero digitado pelo dono vira um id simples (sem acento, minúsculo).
const slugify = (s) =>
  (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const CheckRow = ({ label, checked, onChange, testid }) => (
  <label className="flex items-center gap-3 text-forest text-sm">
    <input data-testid={testid} type="checkbox" checked={!!checked} onChange={(e) => onChange(e.target.checked)} className="w-5 h-5 accent-[#61785d]" />
    {label}
  </label>
);

const Field = ({ label, children }) => (
  <label className="block"><span className="block font-mono text-[11px] uppercase tracking-widest text-emerald-700 mb-1.5">{label}</span>{children}</label>
);

// Preços como texto no formulário (para permitir campo vazio = tamanho removido).
const toText = (obj) => Object.fromEntries(Object.entries(obj || {}).map(([k, v]) => [k, v == null ? "" : String(v)]));
const toNumbers = (obj) => {
  const out = {};
  for (const [k, v] of Object.entries(obj || {})) {
    const n = parseFloat(String(v).replace(",", "."));
    if (Number.isFinite(n) && n >= 0) out[k] = n;
  }
  return out;
};

// Nome do arquivo local a partir de qualquer caminho de imagem da planta.
const fileOf = (img) => {
  if (!img || typeof img !== "string") return "";
  const idx = img.indexOf("images/plants/");
  if (idx < 0) return "";
  return img.slice(idx + "images/plants/".length).split(/[?#]/)[0];
};

export const PlantForm = ({ plant, isNew, photoLabels = {}, onClose, onSaved }) => {
  const initialGenus = plant?.genus || genusOf(plant) || "";
  const genusIsCustom = !!initialGenus && !GENERA.some((g) => g.id === initialGenus);
  const [f, setF] = useState(() => ({
    name: plant?.name || "",
    popular: plant?.popular || "",
    summary: plant?.summary || "",
    cat: plant?.cat || "monsteras",
    genus: genusIsCustom ? "custom" : initialGenus,
    genusCustom: genusIsCustom ? (plant?.genusLabel || initialGenus) : "",
    tag: plant?.tag || "",
    light: plant?.light || "",
    water: plant?.water || "",
    tips: plant?.tips || "",
    img: plant?.img || "",
    available: plant?.available !== false,
    rare: !!plant?.rare,
    variegated: !!plant?.variegated,
    novidade: !!plant?.novidade,
    featured: !!plant?.featured,
    stock: plant?.stock ?? 0,
    prices: toText(plant?.prices),
    promo: !!(plant?.oldPrices && Object.keys(plant.oldPrices).length > 0),
    oldPrices: toText(plant?.oldPrices),
  }));
  const [addSize, setAddSize] = useState("P");
  const [saving, setSaving] = useState(false);
  const [photoQuery, setPhotoQuery] = useState("");
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const setPrice = (key, field) => (e) => setF({ ...f, [field]: { ...f[field], [key]: e.target.value } });

  const addPriceSize = () => {
    if (f.prices[addSize] !== undefined) return;
    setF({ ...f, prices: { ...f.prices, [addSize]: "" } });
  };

  // Envia a foto do aparelho: no modo real sobe para o backend; em
  // demonstração, a foto é reduzida no navegador e fica na planta.
  const onUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) return toast.error("Foto maior que 10 MB");
    setUploading(true);
    try {
      const url = await uploadPhoto(file);
      setF((cur) => ({ ...cur, img: url }));
      toast.success("Foto enviada");
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setUploading(false);
    }
  };

  const save = async (e) => {
    e.preventDefault();
    if (!f.name.trim()) return toast.error("Informe o nome da planta");
    if (!f.img) return toast.error("Escolha uma foto da planta");
    const genusId = f.genus === "custom" ? slugify(f.genusCustom) : f.genus;
    if (f.genus === "custom" && !genusId) return toast.error("Informe o nome do gênero novo");
    setSaving(true);
    try {
      const prices = toNumbers(f.prices);
      const body = {
        name: f.name.trim(),
        popular: f.popular,
        summary: f.summary,
        cat: f.cat,
        genus: genusId,
        genusLabel: f.genus === "custom" ? f.genusCustom.trim() : (GENERA.find((g) => g.id === f.genus)?.label || ""),
        tag: f.tag,
        light: f.light,
        water: f.water,
        tips: f.tips,
        img: f.img,
        available: f.available,
        rare: f.rare,
        variegated: f.variegated,
        novidade: f.novidade,
        featured: f.featured,
        stock: Number(f.stock) || 0,
        prices,
        oldPrices: f.promo ? toNumbers(f.oldPrices) : {},
      };
      if (isNew) {
        await createPlant(body);
        toast.success(isDemo() ? "Planta criada neste navegador (modo demonstração) — ela já aparece no catálogo" : "Planta criada — ela já aparece no catálogo");
      } else {
        await savePlant(plant.id, body);
        toast.success(isDemo() ? "Salvo neste navegador (modo demonstração)" : "Planta salva");
      }
      onSaved();
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setSaving(false);
    }
  };

  const priceKeys = Object.keys(f.prices);
  const chosenFile = fileOf(f.img);
  const isUploadedPhoto = !!f.img && !chosenFile;
  const q = photoQuery.trim().toLowerCase();
  const shownPhotos = LOCAL_PHOTOS.filter((file) => {
    if (!q) return true;
    const label = (photoLabels[file] || "").toLowerCase();
    return label.includes(q) || file.toLowerCase().includes(q);
  });

  return (
    <Dialog open={isNew || !!plant} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent data-testid="plant-form-dialog" className="max-w-xl rounded-[28px] max-h-[92vh] overflow-y-auto font-body">
        <DialogTitle className="font-display text-forest text-2xl font-normal">{isNew ? "Nova planta" : "Editar planta"}</DialogTitle>
        <DialogDescription className="sr-only">Formulário da planta</DialogDescription>
        <form onSubmit={save} className="space-y-4 mt-2">
          <Field label="Foto — escolha a foto da planta">
            <span className="block space-y-2">
              {isUploadedPhoto && (
                <span className="block bg-mint/60 rounded-2xl p-2">
                  <span className="flex items-center gap-3">
                    <img src={imgSrc(f.img)} alt="Foto escolhida" onError={onImgError} className="w-16 h-16 rounded-xl object-cover bg-mint shrink-0" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm text-forest font-semibold">Foto enviada do aparelho</span>
                      <span className="block text-xs text-forest/60">Ela será a foto desta planta.</span>
                    </span>
                    <button type="button" onClick={() => setF({ ...f, img: "" })} aria-label="Remover foto" className="p-2 rounded-full hover:bg-white text-forest shrink-0"><X className="w-4 h-4" /></button>
                  </span>
                </span>
              )}
              <input
                data-testid="plant-photo-search"
                value={photoQuery}
                onChange={(e) => setPhotoQuery(e.target.value)}
                placeholder="Buscar pela planta… ex: Thai, Jiboia, Ficus"
                className={input}
              />
              <span className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-64 overflow-y-auto bg-mint/60 rounded-2xl p-2">
                {shownPhotos.map((file) => {
                  const url = `/images/plants/${file}`;
                  const selected = chosenFile === file || f.img === url;
                  const label = photoLabels[file] || "Foto sem planta";
                  return (
                    <button key={file} type="button" data-testid={`plant-photo-${file}`} onClick={() => setF({ ...f, img: url })} aria-label={label}
                      className={`relative rounded-xl overflow-hidden bg-white text-left ${selected ? "ring-2 ring-vivo ring-offset-2" : ""}`}>
                      <span className="block aspect-square bg-mint">
                        <img src={imgSrc(url)} alt="" onError={onImgError} loading="lazy" className="w-full h-full object-cover" />
                      </span>
                      <span className="block px-1.5 py-1 text-[10px] leading-tight text-forest truncate" title={label}>{label}</span>
                      {selected && <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-vivo grid place-items-center"><Check className="w-3 h-3 text-white" /></span>}
                    </button>
                  );
                })}
              </span>
              {shownPhotos.length === 0 && <span className="block text-sm text-forest/70 text-center py-2">Nenhuma foto dessa planta.</span>}
              <span className="block">
                <input ref={fileRef} data-testid="plant-upload-input" type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={onUpload} />
                <button type="button" data-testid="plant-upload-btn" disabled={uploading} onClick={() => fileRef.current?.click()}
                  className="w-full h-11 rounded-full border border-[#203c32]/20 text-forest text-sm font-semibold hover:bg-mint transition-colors flex items-center justify-center gap-2 disabled:opacity-60">
                  {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                  {uploading ? "Enviando foto…" : "Ou envie uma foto do aparelho"}
                </button>
                {isDemo() && <span className="block text-xs text-forest/60 text-center mt-1">Em demonstração, a foto enviada fica só neste navegador.</span>}
              </span>
            </span>
          </Field>

          <Field label="Nome"><input data-testid="plant-name-input" required minLength={2} value={f.name} onChange={set("name")} className={input} /></Field>
          <Field label="Nome popular"><input data-testid="plant-popular-input" value={f.popular} onChange={set("popular")} placeholder="Ex: Costela-de-Adão" className={input} /></Field>
          <Field label="Resumo de cuidados (aparece no cartão)"><textarea data-testid="plant-summary-input" rows={2} maxLength={300} value={f.summary} onChange={set("summary")} className={input} /></Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Gênero">
              <select data-testid="plant-genus-select" value={f.genus} onChange={set("genus")} className={input}>
                <option value="">Escolher gênero…</option>
                {GENERA.map((g) => <option key={g.id} value={g.id}>{g.label}</option>)}
                <option value="custom">Outro (novo gênero)…</option>
              </select>
            </Field>
            <Field label="Categoria">
              <select data-testid="plant-cat-select" value={f.cat} onChange={set("cat")} className={input}>
                {CATS.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
            </Field>
          </div>
          {f.genus === "custom" && (
            <Field label="Nome do gênero novo"><input data-testid="plant-genus-custom-input" value={f.genusCustom} onChange={set("genusCustom")} placeholder="Ex: Orquídea" className={input} /></Field>
          )}
          <Field label="Etiqueta"><input data-testid="plant-tag-input" value={f.tag} onChange={set("tag")} placeholder="Ex: Rara" className={input} /></Field>

          <Field label="Preços por tamanho (R$ — deixe vazio para remover o tamanho)">
            <span className="block space-y-2">
              {priceKeys.length === 0 && <span className="block text-sm text-forest/70">Sem preço — a planta aparece como “Sob consulta”.</span>}
              {priceKeys.map((key) => (
                <span key={key} className="flex items-center gap-2">
                  <span className="w-20 shrink-0 text-sm text-forest font-semibold">{key}</span>
                  <input data-testid={`plant-price-${key}`} type="number" min={0} step="0.01" value={f.prices[key]} onChange={setPrice(key, "prices")} className={input} placeholder="0,00" />
                </span>
              ))}
              <span className="flex items-center gap-2">
                <select data-testid="plant-add-size-select" value={addSize} onChange={(e) => setAddSize(e.target.value)} className={`${input} w-28`}>
                  {ADD_SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <button type="button" data-testid="plant-add-size-btn" onClick={addPriceSize} className="h-11 px-4 rounded-full border border-[#203c32]/20 text-forest text-sm font-semibold hover:bg-mint transition-colors whitespace-nowrap">Adicionar tamanho</button>
              </span>
            </span>
          </Field>

          <CheckRow testid="plant-promo-checkbox" label="Em promoção (mostra o preço antigo riscado e o selo de desconto)" checked={f.promo} onChange={(v) => setF({ ...f, promo: v })} />
          {f.promo && (
            <Field label="Preço antigo por tamanho (R$ — o valor “de”)">
              <span className="block space-y-2">
                {priceKeys.map((key) => (
                  <span key={key} className="flex items-center gap-2">
                    <span className="w-20 shrink-0 text-sm text-forest font-semibold">{key}</span>
                    <input data-testid={`plant-oldprice-${key}`} type="number" min={0} step="0.01" value={f.oldPrices[key] ?? ""} onChange={setPrice(key, "oldPrices")} className={input} placeholder="0,00" />
                  </span>
                ))}
              </span>
            </Field>
          )}

          <Field label="Luz"><input data-testid="plant-light-input" value={f.light} onChange={set("light")} placeholder="Ex: Luz difusa, sem sol direto" className={input} /></Field>
          <Field label="Rega"><input data-testid="plant-water-input" value={f.water} onChange={set("water")} placeholder="Ex: 2x por semana" className={input} /></Field>
          <Field label="Dica de cuidado (guia completo)"><textarea data-testid="plant-tips-input" rows={3} value={f.tips} onChange={set("tips")} className={input} /></Field>
          <Field label="Mudas em estoque (mostra “restam X mudas” quando for de 1 a 5)"><input data-testid="plant-stock-input" type="number" min={0} value={f.stock} onChange={set("stock")} placeholder="Ex: 3" className={input} /></Field>
          <CheckRow testid="plant-available-checkbox" label="Disponível (desmarque para mostrar como esgotada)" checked={f.available} onChange={(v) => setF({ ...f, available: v })} />
          <CheckRow testid="plant-featured-checkbox" label="Destaque da semana (aparece no topo do catálogo)" checked={f.featured} onChange={(v) => setF({ ...f, featured: v })} />
          <CheckRow testid="plant-rare-checkbox" label="Etiqueta “Rara”" checked={f.rare} onChange={(v) => setF({ ...f, rare: v })} />
          <CheckRow testid="plant-variegated-checkbox" label="Variegada (aparece na aba Variegadas)" checked={f.variegated} onChange={(v) => setF({ ...f, variegated: v })} />
          <CheckRow testid="plant-novidade-checkbox" label="Novidade (mostra o selo “Novidade” no catálogo)" checked={f.novidade} onChange={(v) => setF({ ...f, novidade: v })} />

          <button data-testid="plant-save-btn" disabled={saving} className="w-full h-12 rounded-full bg-vivo text-white font-semibold hover:bg-forest transition-colors flex items-center justify-center gap-2">
            {saving && <Loader2 className="w-4 h-4 animate-spin" />} {isNew ? "Adicionar planta" : "Salvar"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
