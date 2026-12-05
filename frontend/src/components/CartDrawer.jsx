import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2, Truck, MapPin, ShoppingBag } from "lucide-react";
import { useCart, orderLinks } from "./CartContext";
import { STORE } from "../data/plants";
import { imgSrc, onImgError } from "../lib/api";
import { brl } from "../lib/format";
import { calcFreight } from "../lib/freight";
import { WhatsIcon } from "./Icons";

const maskCep = (v) => {
  const d = (v || "").replace(/\D/g, "").slice(0, 8);
  return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d;
};

export const CartDrawer = () => {
  const { items, updateQty, removeItem, subtotal, count, open, setOpen } = useCart();
  const [cep, setCep] = useState("");
  const [mode, setMode] = useState("entrega");
  const [name, setName] = useState("");

  const cepDigits = cep.replace(/\D/g, "");
  const freight = useMemo(() => {
    if (mode === "retirada") return { free: true, price: 0, label: "Retirada em Goiatuba" };
    if (cepDigits.length !== 8) return null;
    const res = calcFreight(cepDigits, items.map((i) => i.variant));
    return res.error ? { error: res.error } : res;
  }, [mode, cepDigits, items]);

  const freightValue = freight && !freight.error ? freight.price : 0;
  const total = subtotal + freightValue;
  const canCheckout = items.length > 0 && (mode === "retirada" || (freight && !freight.error));

  const order = useMemo(
    () => ({
      items,
      subtotal,
      freight: freight && !freight.error ? freight : null,
      total,
      name: name.trim(),
      mode,
      cep: cepDigits.length === 8 ? maskCep(cepDigits) : "",
      freightLabel: freight && !freight.error && !freight.free ? `${freight.city} (Faixa ${freight.band})` : undefined,
    }),
    [items, subtotal, freight, total, name, mode, cepDigits]
  );
  const links = useMemo(() => (canCheckout ? orderLinks(order) : null), [canCheckout, order]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div key="backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(false)} className="fixed inset-0 z-[60] bg-forest/50 backdrop-blur-[2px]" />
          <motion.aside key="drawer" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
            className="fixed top-0 right-0 bottom-0 z-[61] w-full max-w-md bg-white shadow-2xl flex flex-col"
            role="dialog" aria-label="Seu carrinho">
            <div className="flex items-center justify-between px-5 py-4 border-b border-tan/40">
              <h2 className="font-display text-forest text-2xl flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-vivo" /> Seu carrinho
                <span className="text-base text-forest/60">({count} {count === 1 ? "item" : "itens"})</span>
              </h2>
              <button onClick={() => setOpen(false)} aria-label="Fechar carrinho"
                className="grid place-items-center w-10 h-10 rounded-full border border-tan/60 text-forest hover:bg-sand transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="h-full grid place-items-center text-center">
                  <div>
                    <ShoppingBag className="w-12 h-12 mx-auto text-tan" />
                    <p className="font-display text-forest text-2xl mt-4">Seu carrinho está vazio</p>
                    <p className="text-forest/60 text-sm mt-2">Escolha uma muda no catálogo e toque em “Adicionar ao carrinho”.</p>
                    <button onClick={() => setOpen(false)}
                      className="mt-6 h-11 px-6 rounded-full bg-vivo text-white text-sm font-semibold hover:bg-forest transition-colors">
                      Ver catálogo
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <ul className="space-y-4">
                    {items.map((it) => (
                      <li key={it.key} className="flex gap-3 rounded-2xl border border-tan/40 p-3">
                        <img src={imgSrc(it.img)} alt={it.name} onError={onImgError} className="w-16 h-20 rounded-xl object-cover bg-sand shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="font-display text-forest text-lg leading-tight">{it.name}</p>
                          <p className="text-sm text-forest/60">Tamanho {it.variant} · {brl(it.price)} cada</p>
                          <div className="mt-2 flex items-center gap-2">
                            <div className="flex items-center rounded-full border border-tan/60">
                              <button aria-label="Diminuir quantidade" onClick={() => updateQty(it.key, it.qty - 1)}
                                className="w-8 h-8 grid place-items-center text-forest hover:text-vivo"><Minus className="w-4 h-4" /></button>
                              <span className="w-6 text-center text-sm font-semibold">{it.qty}</span>
                              <button aria-label="Aumentar quantidade" onClick={() => updateQty(it.key, it.qty + 1)}
                                className="w-8 h-8 grid place-items-center text-forest hover:text-vivo"><Plus className="w-4 h-4" /></button>
                            </div>
                            <button aria-label="Remover do carrinho" onClick={() => removeItem(it.key)}
                              className="w-8 h-8 grid place-items-center rounded-full text-[#c0392b] hover:bg-[#fdecec] transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                            <span className="ml-auto font-semibold text-forest">{brl(it.price * it.qty)}</span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 rounded-2xl bg-sand/60 p-4">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-forest/60 mb-3 flex items-center gap-1.5">
                      <Truck className="w-4 h-4" /> Entrega e frete
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <button type="button" onClick={() => setMode("retirada")}
                        className={`rounded-2xl border px-3 py-3 text-left text-sm font-semibold transition-colors ${mode === "retirada" ? "border-forest bg-forest text-white" : "border-tan/60 bg-white text-forest"}`}>
                        Retirada em Goiatuba
                        <span className="block text-xs font-normal opacity-80 mt-0.5">Grátis</span>
                      </button>
                      <button type="button" onClick={() => setMode("entrega")}
                        className={`rounded-2xl border px-3 py-3 text-left text-sm font-semibold transition-colors ${mode === "entrega" ? "border-forest bg-forest text-white" : "border-tan/60 bg-white text-forest"}`}>
                        Entrega
                        <span className="block text-xs font-normal opacity-80 mt-0.5">Frete pelo CEP</span>
                      </button>
                    </div>
                    {mode === "entrega" && (
                      <div className="mt-3">
                        <label className="flex items-center gap-2 rounded-full border border-tan/60 bg-white px-4 h-11">
                          <MapPin className="w-4 h-4 text-forest/60 shrink-0" />
                          <input value={cep} onChange={(e) => setCep(maskCep(e.target.value))} inputMode="numeric"
                            placeholder="CEP de entrega (ex.: 74000-000)" aria-label="CEP de entrega"
                            className="w-full bg-transparent outline-none text-sm text-forest placeholder:text-forest/40" />
                        </label>
                        {cepDigits.length === 8 && freight && !freight.error && (
                          <p className="mt-2 text-sm text-forest">
                            {freight.free
                              ? "Frete grátis — Goiatuba"
                              : `${freight.label}: ${brl(freight.price)}`}
                          </p>
                        )}
                        {cepDigits.length > 0 && cepDigits.length < 8 && (
                          <p className="mt-2 text-sm text-[#c0392b]">Digite o CEP completo com 8 dígitos.</p>
                        )}
                        {freight && freight.error && <p className="mt-2 text-sm text-[#c0392b]">{freight.error}</p>}
                      </div>
                    )}
                  </div>

                  <div className="mt-4">
                    <label className="font-mono text-[11px] uppercase tracking-widest text-forest/60">Seu nome</label>
                    <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Como devemos te chamar?"
                      aria-label="Seu nome"
                      className="mt-2 w-full h-11 rounded-full border border-tan/60 bg-white px-4 text-sm text-forest placeholder:text-forest/40 outline-none focus:border-vivo" />
                  </div>
                </>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-tan/40 px-5 py-4 bg-white">
                <div className="space-y-1 text-sm text-forest">
                  <p className="flex justify-between"><span>Subtotal</span><span className="font-semibold">{brl(subtotal)}</span></p>
                  <p className="flex justify-between">
                    <span>Frete</span>
                    <span className="font-semibold">
                      {mode === "retirada" || (freight && freight.free) ? "Grátis" : freight && !freight.error ? brl(freight.price) : "—"}
                    </span>
                  </p>
                  <p className="flex justify-between font-display text-xl pt-1"><span>Total</span><span>{brl(total)}</span></p>
                </div>
                {!canCheckout && (
                  <p className="mt-2 text-[13px] text-[#c0392b]">Informe o CEP de entrega para calcular o frete e finalizar.</p>
                )}
                <p className="mt-3 text-[13px] text-forest/70 leading-relaxed">
                  Pagamento só via Pix: o pedido chega pronto no nosso WhatsApp e a gente te envia a chave Pix no chat.
                </p>
                <div className="mt-3 grid gap-2">
                  <a href={links ? links.goiania64 : undefined} target="_blank" rel="noreferrer"
                    onClick={(e) => { if (!canCheckout) e.preventDefault(); }}
                    className={`flex items-center justify-center gap-2 h-12 rounded-full text-white text-sm font-semibold transition-colors ${canCheckout ? "bg-[#25D366] hover:bg-forest" : "bg-tan/60 cursor-not-allowed"}`}>
                    <WhatsIcon className="w-5 h-5" /> Finalizar no WhatsApp {STORE.whatsappDisplay}
                  </a>
                  <a href={links ? links.sp11 : undefined} target="_blank" rel="noreferrer"
                    onClick={(e) => { if (!canCheckout) e.preventDefault(); }}
                    className={`flex items-center justify-center gap-2 h-12 rounded-full text-white text-sm font-semibold transition-colors ${canCheckout ? "bg-vivo hover:bg-forest" : "bg-tan/60 cursor-not-allowed"}`}>
                    <WhatsIcon className="w-5 h-5" /> Finalizar no WhatsApp {STORE.whatsapp2Display}
                  </a>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
