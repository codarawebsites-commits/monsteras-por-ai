import { useRef, useState } from "react";
import { Loader2, Upload } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "../components/ui/dialog";
import { CATEGORIES } from "../data/plants";
import { api, errMsg, imgSrc, onImgError } from "../lib/api";

const EMPTY = { name: "", popular: "", summary: "", cat: "monsteras", tag: "", light: "", water: "", tips: "", img: "", available: true, rare: false, variegated: false, novidade: false, featured: false, stock: 0 };
const input = "w-full rounded-xl border border-[#203c32]/15 bg-white px-4 py-3 text-forest text-sm outline-none focus:border-[#61785d] transition-colors";

const CATS = CATEGORIES.filter((c) => c.id !== "variegadas");
const Check = ({ label, checked, onChange, testid }) => (
  <label className="flex items-center gap-3 text-forest text-sm">
    <input data-testid={testid} type="checkbox" checked={!!checked} onChange={(e) => onChange(e.target.checked)} className="w-5 h-5 accent-[#61785d]" />
    {label}
  </label>
);

const Field = ({ label, children }) => (
  <label className="block"><span className="block font-mono text-[11px] uppercase tracking-widest text-emerald-700 mb-1.5">{label}</span>{children}</label>
);

export const PlantForm = ({ plant, onClose, onSaved }) => {
  const [f, setF] = useState(plant?.id ? { ...EMPTY, ...plant } : EMPTY);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const upload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const { data } = await api.post("/admin/upload", fd);
      setF((cur) => ({ ...cur, img: data.url }));
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setUploading(false);
    }
  };

  const save = async (e) => {
    e.preventDefault();
    if (!f.img) return toast.error("Envie uma foto da planta");
    setSaving(true);
    try {
      const body = { name: f.name, popular: f.popular, summary: f.summary, cat: f.cat, tag: f.tag, light: f.light, water: f.water, tips: f.tips, img: f.img, available: f.available, rare: f.rare, variegated: f.variegated, novidade: f.novidade, featured: f.featured, stock: Number(f.stock) || 0 };
      if (f.id) await api.patch(`/admin/plants/${f.id}`, body);
      else await api.post("/admin/plants", body);
      toast.success("Planta salva");
      onSaved();
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={!!plant} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent data-testid="plant-form-dialog" className="max-w-xl rounded-[28px] max-h-[92vh] overflow-y-auto font-body">
        <DialogTitle className="font-display text-forest text-2xl font-normal">{f.id ? "Editar planta" : "Nova planta"}</DialogTitle>
        <DialogDescription className="sr-only">Formulário da planta</DialogDescription>
        <form onSubmit={save} className="space-y-4 mt-2">
          <div className="flex gap-4 items-center">
            <div className="w-24 h-28 shrink-0 rounded-t-full rounded-b-2xl bg-mint overflow-hidden">
              {f.img && <img src={imgSrc(f.img)} alt="" onError={onImgError} className="w-full h-full object-cover" />}
            </div>
            <input ref={fileRef} type="file" accept="image/*" onChange={upload} className="hidden" data-testid="plant-image-input" />
            <button type="button" data-testid="plant-image-upload-btn" onClick={() => fileRef.current?.click()}
              className="flex items-center gap-2 h-11 px-5 rounded-full border border-[#203c32]/20 text-forest text-sm font-semibold hover:bg-mint transition-colors">
              {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />} {f.img ? "Trocar foto" : "Enviar foto"}
            </button>
          </div>
          <Field label="Nome"><input data-testid="plant-name-input" required minLength={2} value={f.name} onChange={set("name")} className={input} /></Field>
          <Field label="Nome popular"><input data-testid="plant-popular-input" value={f.popular} onChange={set("popular")} placeholder="Ex: Costela-de-Adão" className={input} /></Field>
          <Field label="Resumo de cuidados (aparece no cartão)"><textarea data-testid="plant-summary-input" rows={2} maxLength={300} value={f.summary} onChange={set("summary")} className={input} /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Categoria">
              <select data-testid="plant-cat-select" value={f.cat} onChange={set("cat")} className={input}>
                {CATS.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
            </Field>
            <Field label="Etiqueta"><input data-testid="plant-tag-input" value={f.tag} onChange={set("tag")} placeholder="Ex: Rara" className={input} /></Field>
          </div>
          <Field label="Luz"><input data-testid="plant-light-input" value={f.light} onChange={set("light")} placeholder="Ex: Luz difusa, sem sol direto" className={input} /></Field>
          <Field label="Rega"><input data-testid="plant-water-input" value={f.water} onChange={set("water")} placeholder="Ex: 2x por semana" className={input} /></Field>
          <Field label="Dica de cuidado (guia completo)"><textarea data-testid="plant-tips-input" rows={3} value={f.tips} onChange={set("tips")} className={input} /></Field>
          <Field label="Mudas em estoque (mostra “restam X mudas” quando for de 1 a 5)"><input data-testid="plant-stock-input" type="number" min={0} value={f.stock} onChange={set("stock")} placeholder="Ex: 3" className={input} /></Field>
          <label className="flex items-center gap-3 text-forest text-sm">
            <input data-testid="plant-available-checkbox" type="checkbox" checked={f.available} onChange={(e) => setF({ ...f, available: e.target.checked })} className="w-5 h-5 accent-[#61785d]" />
            Disponível (desmarque para mostrar como esgotada)
          </label>
          <Check testid="plant-featured-checkbox" label="Destaque da semana (aparece no topo do catálogo)" checked={f.featured} onChange={(v) => setF({ ...f, featured: v })} />
          <Check testid="plant-rare-checkbox" label="Etiqueta “Rara”" checked={f.rare} onChange={(v) => setF({ ...f, rare: v })} />
          <Check testid="plant-variegated-checkbox" label="Variegada (aparece na aba Variegadas)" checked={f.variegated} onChange={(v) => setF({ ...f, variegated: v })} />
          <Check testid="plant-novidade-checkbox" label="Novidade (mostra o selo “Novidade” no catálogo)" checked={f.novidade} onChange={(v) => setF({ ...f, novidade: v })} />
          <button data-testid="plant-save-btn" disabled={saving || uploading} className="w-full h-12 rounded-full bg-vivo text-white font-semibold hover:bg-forest transition-colors flex items-center justify-center gap-2">
            {saving && <Loader2 className="w-4 h-4 animate-spin" />} Salvar
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
