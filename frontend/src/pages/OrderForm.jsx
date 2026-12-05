import { useMemo, useState } from "react";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "../components/ui/dialog";
import { errMsg } from "../lib/api";
import { brl } from "../lib/format";
import { saveOrder, isDemo, ORDER_STATUSES, orderTotal } from "../lib/admin";

const input = "w-full rounded-xl border border-[#203c32]/15 bg-white px-4 py-3 text-forest text-sm outline-none focus:border-[#61785d] transition-colors";

const Field = ({ label, children }) => (
  <label className="block"><span className="block font-mono text-[11px] uppercase tracking-widest text-emerald-700 mb-1.5">{label}</span>{children}</label>
);

const today = () => new Date().toISOString().slice(0, 10);

export const OrderForm = ({ order, plants, onClose, onSaved }) => {
  const [f, setF] = useState(() => ({
    customerName: order?.customerName || "",
    customerPhone: order?.customerPhone || "",
    status: order?.status || "Novo",
    notes: order?.notes || "",
    date: order?.date || today(),
    items: (order?.items || []).map((it) => ({ ...it })),
  }));
  const [pickPlant, setPickPlant] = useState("");
  const [pickSize, setPickSize] = useState("");
  const [pickQty, setPickQty] = useState(1);
  const [saving, setSaving] = useState(false);

  const picked = useMemo(() => (plants || []).find((p) => p.id === pickPlant), [plants, pickPlant]);
  const pickedSizes = useMemo(() => (picked?.prices ? Object.keys(picked.prices) : []), [picked]);
  const pickedPrice = picked && pickSize ? picked.prices?.[pickSize] : undefined;
  const total = orderTotal(f);

  const addItem = () => {
    if (!picked || !pickSize || pickedPrice === undefined) return toast.error("Escolha a planta e o tamanho");
    setF((cur) => ({
      ...cur,
      items: [...cur.items, { plantId: picked.id, name: picked.name, size: pickSize, qty: Math.max(1, Number(pickQty) || 1), price: Number(pickedPrice) }],
    }));
    setPickPlant("");
    setPickSize("");
    setPickQty(1);
  };

  const removeItem = (i) => setF((cur) => ({ ...cur, items: cur.items.filter((_, j) => j !== i) }));

  const save = async (e) => {
    e.preventDefault();
    if (!f.customerName.trim()) return toast.error("Informe o nome do cliente");
    if (!f.items.length) return toast.error("Adicione ao menos uma planta ao pedido");
    setSaving(true);
    try {
      await saveOrder({ ...(order || {}), ...f, customerName: f.customerName.trim(), items: f.items });
      toast.success(isDemo() ? "Pedido salvo neste navegador (modo demonstração)" : "Pedido salvo");
      onSaved();
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent data-testid="order-form-dialog" className="max-w-xl rounded-[28px] max-h-[92vh] overflow-y-auto font-body">
        <DialogTitle className="font-display text-forest text-2xl font-normal">{order ? "Editar pedido" : "Novo pedido"}</DialogTitle>
        <DialogDescription className="sr-only">Formulário do pedido</DialogDescription>
        <form onSubmit={save} className="space-y-4 mt-2">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Cliente">
              <input data-testid="order-customer-input" required value={f.customerName} onChange={(e) => setF({ ...f, customerName: e.target.value })} placeholder="Nome do cliente" className={input} />
            </Field>
            <Field label="Telefone (WhatsApp)">
              <input data-testid="order-phone-input" value={f.customerPhone} onChange={(e) => setF({ ...f, customerPhone: e.target.value })} placeholder="(64) 99999-9999" className={input} />
            </Field>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Data do pedido">
              <input data-testid="order-date-input" type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} className={input} />
            </Field>
            <Field label="Status">
              <select data-testid="order-status-select" value={f.status} onChange={(e) => setF({ ...f, status: e.target.value })} className={input}>
                {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </Field>
          </div>

          <div>
            <span className="block font-mono text-[11px] uppercase tracking-widest text-emerald-700 mb-1.5">Itens — preço automático do catálogo</span>
            <div className="bg-mint/60 rounded-2xl p-3 space-y-2">
              {f.items.length === 0 && <p className="text-sm text-forest/70 px-1 py-1">Nenhum item ainda. Escolha a planta abaixo.</p>}
              {f.items.map((it, i) => (
                <div key={i} data-testid={`order-item-${i}`} className="flex items-center gap-2 bg-white rounded-xl px-3 py-2 text-sm text-forest">
                  <span className="flex-1 min-w-0 truncate">{it.qty}x {it.name}{it.size ? ` (${it.size})` : ""}</span>
                  <span className="shrink-0 font-semibold">{brl((Number(it.price) || 0) * (Number(it.qty) || 0))}</span>
                  <button type="button" data-testid={`order-item-remove-${i}`} onClick={() => removeItem(i)} className="p-1.5 rounded-full hover:bg-mint text-red-600" aria-label="Remover item"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
              <div className="flex flex-wrap gap-2">
                <select data-testid="order-pick-plant" value={pickPlant} onChange={(e) => { setPickPlant(e.target.value); setPickSize(""); }} className={`${input} flex-1 min-w-[160px]`}>
                  <option value="">Escolher planta…</option>
                  {(plants || []).map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
                <select data-testid="order-pick-size" value={pickSize} onChange={(e) => setPickSize(e.target.value)} disabled={!picked} className={`${input} w-28`}>
                  <option value="">Tamanho</option>
                  {pickedSizes.map((s) => <option key={s} value={s}>{s} — {brl(picked.prices[s])}</option>)}
                </select>
                <input data-testid="order-pick-qty" type="number" min={1} value={pickQty} onChange={(e) => setPickQty(e.target.value)} className={`${input} w-20`} aria-label="Quantidade" />
                <button type="button" data-testid="order-add-item-btn" onClick={addItem} className="h-12 px-4 rounded-full bg-forest text-white text-sm font-semibold flex items-center gap-1.5">
                  <Plus className="w-4 h-4" /> Adicionar
                </button>
              </div>
            </div>
            <p className="text-right font-display text-forest text-2xl mt-3">Total: {brl(total)}</p>
          </div>

          <Field label="Observações">
            <textarea data-testid="order-notes-input" value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} rows={2} placeholder="Ex: retirar na loja, embalar para presente…" className={input} />
          </Field>

          <button data-testid="order-save-btn" disabled={saving} className="w-full h-12 rounded-full bg-vivo text-white font-semibold hover:bg-forest transition-colors flex items-center justify-center gap-2">
            {saving && <Loader2 className="w-4 h-4 animate-spin" />} Salvar pedido
          </button>
          {isDemo() && <p className="text-xs text-forest/60 text-center">Modo demonstração: salvo só neste navegador.</p>}
        </form>
      </DialogContent>
    </Dialog>
  );
};
