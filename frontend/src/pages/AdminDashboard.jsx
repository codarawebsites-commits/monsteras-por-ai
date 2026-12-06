import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Pencil, LogOut, ExternalLink, Search, Save, Loader2, MessageCircle, Plus, Copy, CreditCard, Bell, Package, Users, BarChart3, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Logo } from "../components/Logo";
import { Switch } from "../components/ui/switch";
import { GENERA, PLANTS, genusOf, withExtras } from "../data/plants";
import { errMsg, imgSrc, onImgError } from "../lib/api";
import { brl } from "../lib/format";
import {
  isAuthed, isDemo, logoutAdmin, loadAdminPlants, loadSettings, saveSettings, savePlant, syncDatabase,
  loadOrders, saveOrder, computeReport, deriveCustomers, buildOrderMessage, orderTotal, orderShortId, ORDER_STATUSES,
} from "../lib/admin";
import { PlantForm } from "./PlantForm";
import { OrderForm } from "./OrderForm";

const input = "w-full rounded-xl border border-[#203c32]/15 bg-white px-4 py-3 text-forest text-sm outline-none focus:border-[#61785d] transition-colors";

const priceSummary = (p) => {
  if (!p.prices || !Object.keys(p.prices).length) return "Sob consulta";
  return Object.entries(p.prices).map(([k, v]) => `${k} ${brl(v)}`).join(" · ");
};

const Item = ({ p, onEdit, onToggle }) => (
  <li data-testid={`admin-plant-${p.id}`} className="flex items-center gap-2 sm:gap-4 bg-white rounded-2xl p-3 pr-2 sm:pr-4 border border-[#203c32]/10">
    <img src={imgSrc(p.img)} alt="" onError={onImgError} className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover bg-mint shrink-0" />
    <div className="min-w-0 flex-1">
      <p className="font-display text-forest text-base sm:text-lg leading-tight line-clamp-2">{p.name}</p>
      <p className="text-xs text-forest/70 truncate">{priceSummary(p)}{p.oldPrices && Object.keys(p.oldPrices).length ? " · em promoção" : ""}</p>
    </div>
    <label className="hidden sm:flex items-center gap-2 text-xs text-forest/80">
      {p.available === false ? "Esgotada" : "Em estoque"}
      <Switch className="data-[state=checked]:bg-[#61785d]" data-testid={`admin-toggle-${p.id}`} checked={p.available !== false} onCheckedChange={() => onToggle(p)} />
    </label>
    <Switch className="sm:hidden data-[state=checked]:bg-[#61785d]" data-testid={`admin-toggle-m-${p.id}`} checked={p.available !== false} onCheckedChange={() => onToggle(p)} />
    <button data-testid={`admin-edit-${p.id}`} onClick={() => onEdit(p)} className="p-2 rounded-full hover:bg-mint text-forest" aria-label="Editar"><Pencil className="w-4 h-4" /></button>
  </li>
);

const Card = ({ label, value, testid }) => (
  <div data-testid={testid} className="bg-white rounded-2xl border border-[#203c32]/10 px-4 py-3">
    <p className="font-mono text-[11px] uppercase tracking-widest text-emerald-700">{label}</p>
    <p className="font-display text-forest text-3xl mt-1">{value}</p>
  </div>
);

const Empty = ({ title, text }) => (
  <div data-testid="admin-empty-state" className="bg-white rounded-2xl border border-[#203c32]/10 p-6 text-center">
    <p className="font-display text-forest text-xl">{title}</p>
    <p className="text-forest/70 text-sm mt-1">{text}</p>
  </div>
);

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      return true;
    } catch {
      return false;
    }
  }
}

const FREIGHT_BANDS = [
  { id: "A", label: "Faixa A — cidades vizinhas (até ~60 km)" },
  { id: "B", label: "Faixa B — até ~120 km" },
  { id: "C", label: "Faixa C — até ~200 km" },
  { id: "D", label: "Faixa D — acima de ~200 km" },
];
const SIZES = ["P", "M", "G", "GG"];

function SettingsTab() {
  const [s, setS] = useState(null);
  const [saving, setSaving] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncResult, setSyncResult] = useState(null);

  useEffect(() => {
    loadSettings().then(setS);
  }, []);

  // Sincroniza o banco no próprio backend (sem Shell do Render).
  // Em demonstração, só avisa que precisa da publicação — nunca finge.
  const sync = async () => {
    if (isDemo()) {
      toast.info("A sincronização do banco só funciona depois da publicação do backend novo.");
      return;
    }
    setSyncing(true);
    setSyncResult(null);
    try {
      const r = await syncDatabase();
      setSyncResult(r);
      toast.success("Banco sincronizado");
    } catch (e) {
      if (e?.demo) toast.info("A sincronização do banco só funciona depois da publicação do backend novo.");
      else toast.error(errMsg(e));
    } finally {
      setSyncing(false);
    }
  };

  const setFreight = (band, size, value) => {
    const n = parseFloat(String(value).replace(",", "."));
    setS((cur) => ({
      ...cur,
      freight: { ...cur.freight, [band]: { ...cur.freight[band], [size]: Number.isFinite(n) ? n : 0 } },
    }));
  };

  const save = async () => {
    setSaving(true);
    try {
      await saveSettings(s);
      toast.success(isDemo() ? "Salvo neste navegador (modo demonstração)" : "Configurações salvas");
    } catch (e) {
      toast.error(errMsg(e));
    } finally {
      setSaving(false);
    }
  };

  if (!s) return <p className="text-forest/70 text-sm py-6">Carregando configurações…</p>;

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl border border-[#203c32]/10 p-5">
        <h2 className="font-display text-forest text-2xl">WhatsApp de pedidos</h2>
        <p className="text-forest/70 text-sm mt-1">São os dois números que recebem o pedido pronto do carrinho.</p>
        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <label className="block">
            <span className="block font-mono text-[11px] uppercase tracking-widest text-emerald-700 mb-1.5">WhatsApp 1 — número (só dígitos, com DDD)</span>
            <input data-testid="admin-settings-wa1" value={s.whatsapp} onChange={(e) => setS({ ...s, whatsapp: e.target.value.replace(/\D/g, "") })} className={input} />
            <span className="block font-mono text-[11px] uppercase tracking-widest text-emerald-700 mb-1.5 mt-3">Como aparece na loja</span>
            <input data-testid="admin-settings-wa1-display" value={s.whatsappDisplay} onChange={(e) => setS({ ...s, whatsappDisplay: e.target.value })} className={input} />
          </label>
          <label className="block">
            <span className="block font-mono text-[11px] uppercase tracking-widest text-emerald-700 mb-1.5">WhatsApp 2 — número (só dígitos, com DDD)</span>
            <input data-testid="admin-settings-wa2" value={s.whatsapp2} onChange={(e) => setS({ ...s, whatsapp2: e.target.value.replace(/\D/g, "") })} className={input} />
            <span className="block font-mono text-[11px] uppercase tracking-widest text-emerald-700 mb-1.5 mt-3">Como aparece na loja</span>
            <input data-testid="admin-settings-wa2-display" value={s.whatsapp2Display} onChange={(e) => setS({ ...s, whatsapp2Display: e.target.value })} className={input} />
          </label>
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-[#203c32]/10 p-5">
        <h2 className="font-display text-forest text-2xl">Frete por faixa</h2>
        <p className="text-forest/70 text-sm mt-1">Valores em R$ por faixa de distância e pelo maior porte do pedido. Goiatuba tem frete grátis.</p>
        <div className="space-y-4 mt-4">
          {FREIGHT_BANDS.map((b) => (
            <div key={b.id}>
              <p className="font-mono text-[11px] uppercase tracking-widest text-emerald-700 mb-1.5">{b.label}</p>
              <div className="grid grid-cols-4 gap-2">
                {SIZES.map((size) => (
                  <label key={size} className="block">
                    <span className="block text-xs text-forest/70 mb-1">{size}</span>
                    <input data-testid={`admin-freight-${b.id}-${size}`} type="number" min={0} step="0.01" value={s.freight?.[b.id]?.[size] ?? ""} onChange={(e) => setFreight(b.id, size, e.target.value)} className={input} />
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
        <label className="flex items-center gap-3 text-forest text-sm mt-5">
          <input data-testid="admin-settings-freepickup" type="checkbox" checked={!!s.freePickup} onChange={(e) => setS({ ...s, freePickup: e.target.checked })} className="w-5 h-5 accent-[#61785d]" />
          Retirada grátis em Goiatuba
        </label>
      </section>

      <section className="bg-white rounded-2xl border border-[#203c32]/10 p-5">
        <h2 className="font-display text-forest text-2xl">Banco de dados</h2>
        <p className="text-forest/70 text-sm mt-1">Atualiza preços, imagens, notas e potes no banco a partir do catálogo e marca as plantas removidas como apagadas. É o mesmo trabalho do script de sincronização — sem precisar do Shell do Render.</p>
        <button data-testid="admin-sync-btn" disabled={syncing} onClick={sync} className="mt-4 h-12 px-6 rounded-full bg-forest text-white font-semibold hover:bg-vivo transition-colors flex items-center gap-2 disabled:opacity-60">
          {syncing ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />} Sincronizar banco
        </button>
        {syncResult && (
          <p data-testid="admin-sync-result" className="text-sm text-emerald-700 bg-mint rounded-xl px-4 py-3 mt-4">
            Sincronização concluída: {syncResult.inserted} plantas novas, {syncResult.updated} atualizadas, {syncResult.removed} removidas. Total ativo: {syncResult.active} plantas.
          </p>
        )}
        {isDemo() && <p className="text-xs text-forest/60 mt-3">Modo demonstração: a sincronização só funciona depois da publicação do backend novo.</p>}
      </section>

      <button data-testid="admin-settings-save-btn" disabled={saving} onClick={save} className="w-full h-12 rounded-full bg-vivo text-white font-semibold hover:bg-forest transition-colors flex items-center justify-center gap-2">
        {saving && <Loader2 className="w-4 h-4 animate-spin" />} Salvar configurações
      </button>
      {isDemo() && <p className="text-xs text-forest/60 text-center">Modo demonstração: salvo só neste navegador.</p>}
    </div>
  );
}

// --- Pedidos (v3) ---
function OrdersTab({ plants }) {
  const [orders, setOrders] = useState(null);
  const [status, setStatus] = useState("todos");
  const [query, setQuery] = useState("");
  const [form, setForm] = useState(null); // null | {} (novo) | pedido (editar)

  const load = useCallback(() => {
    loadOrders().then(setOrders).catch(() => setOrders([]));
  }, []);

  useEffect(() => { load(); }, [load]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (orders ?? []).filter((o) => {
      if (status !== "todos" && o.status !== status) return false;
      if (!q) return true;
      return `${o.customerName} ${o.customerPhone}`.toLowerCase().includes(q);
    });
  }, [orders, status, query]);

  const changeStatus = async (o, next) => {
    try {
      await saveOrder({ ...o, status: next });
      toast.success(`Pedido #${orderShortId(o.id)} marcado como ${next}`);
      load();
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  const copyMessage = async (o) => {
    const ok = await copyText(buildOrderMessage(o));
    toast[ok ? "success" : "error"](ok ? "Mensagem copiada — cole no WhatsApp do cliente" : "Não consegui copiar");
  };

  return (
    <div className="mt-4 space-y-4">
      <div className="bg-white rounded-2xl border border-[#203c32]/10 p-4 flex items-start gap-3">
        <MessageCircle className="w-5 h-5 text-vivo shrink-0 mt-0.5" />
        <p className="text-sm text-forest/80">
          Os pedidos chegam pelo WhatsApp. Registre aqui cada pedido fechado no chat, para acompanhar o status e ver o relatório de vendas.
        </p>
      </div>

      <div className="flex gap-2 flex-wrap">
        <div className="relative flex-1 min-w-[180px]">
          <Search className="w-4 h-4 text-forest/50 absolute left-4 top-1/2 -translate-y-1/2" />
          <input data-testid="admin-orders-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar por cliente ou telefone…" className={`${input} pl-11`} />
        </div>
        <select data-testid="admin-orders-status-filter" value={status} onChange={(e) => setStatus(e.target.value)} className={`${input} w-auto`}>
          <option value="todos">Todos os status</option>
          {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <button data-testid="admin-new-order-btn" onClick={() => setForm({})} className="h-12 px-5 rounded-full bg-vivo text-white text-sm font-semibold hover:bg-forest transition-colors flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> Novo pedido
        </button>
      </div>

      {orders === null && <p className="text-forest/70 text-sm py-6">Carregando pedidos…</p>}
      {orders && orders.length === 0 && (
        <Empty title="Nenhum pedido registrado ainda" text="Quando um pedido chegar pelo WhatsApp, toque em “Novo pedido” e registre aqui." />
      )}
      {orders && filtered.length === 0 && orders.length > 0 && <p className="text-forest/70 text-sm py-6 text-center">Nenhum pedido com esse filtro.</p>}

      <ul className="space-y-2">
        {filtered.map((o) => (
          <li key={o.id} data-testid={`admin-order-${o.id}`} className="bg-white rounded-2xl border border-[#203c32]/10 p-4">
            <div className="flex items-start gap-3">
              <div className="min-w-0 flex-1">
                <p className="font-display text-forest text-lg leading-tight">#{orderShortId(o.id)} — {o.customerName}</p>
                <p className="text-xs text-forest/70">{o.customerPhone} · {o.date || "sem data"}</p>
                <p className="text-sm text-forest/80 mt-1">
                  {(o.items || []).map((it) => `${it.qty}x ${it.name}${it.size ? ` (${it.size})` : ""}`).join(" · ")}
                </p>
                {o.notes && <p className="text-xs text-forest/60 mt-1">Obs: {o.notes}</p>}
              </div>
              <p className="font-display text-forest text-xl shrink-0">{brl(Number(o.total) || orderTotal(o))}</p>
            </div>
            <div className="flex gap-2 mt-3 flex-wrap">
              <select data-testid={`admin-order-status-${o.id}`} value={o.status} onChange={(e) => changeStatus(o, e.target.value)} className={`${input} w-auto h-10 py-0`}>
                {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <button data-testid={`admin-order-msg-${o.id}`} onClick={() => copyMessage(o)} className="h-10 px-4 rounded-full border border-[#203c32]/20 text-forest text-sm font-semibold hover:bg-mint flex items-center gap-1.5">
                <Copy className="w-4 h-4" /> Mensagem p/ cliente
              </button>
              <button data-testid={`admin-order-edit-${o.id}`} onClick={() => setForm(o)} className="h-10 px-4 rounded-full border border-[#203c32]/20 text-forest text-sm font-semibold hover:bg-mint flex items-center gap-1.5">
                <Pencil className="w-4 h-4" /> Editar
              </button>
            </div>
          </li>
        ))}
      </ul>

      {form && <OrderForm order={form.id ? form : null} plants={plants} onClose={() => setForm(null)} onSaved={() => { setForm(null); load(); }} />}
    </div>
  );
}

// --- Relatório de vendas (v3) ---
function ReportTab() {
  const [orders, setOrders] = useState(null);

  useEffect(() => {
    loadOrders().then(setOrders).catch(() => setOrders([]));
  }, []);

  const report = useMemo(() => computeReport(orders ?? []), [orders]);

  if (orders === null) return <p className="text-forest/70 text-sm py-6 mt-4">Carregando relatório…</p>;
  if (orders.length === 0) {
    return (
      <div className="mt-4">
        <Empty title="Sem vendas registradas ainda" text="O relatório aparece aqui quando o primeiro pedido for registrado na aba Pedidos." />
      </div>
    );
  }

  return (
    <div className="mt-4 space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
        <Card testid="admin-report-total" label="Total vendido" value={brl(report.totalSold)} />
        <Card testid="admin-report-count" label="Pedidos" value={report.count} />
        <Card testid="admin-report-ticket" label="Ticket médio" value={brl(report.avgTicket)} />
      </div>

      <section className="bg-white rounded-2xl border border-[#203c32]/10 p-5">
        <h2 className="font-display text-forest text-2xl">Pedidos por status</h2>
        <ul className="mt-3 space-y-1.5">
          {ORDER_STATUSES.map((s) => (
            <li key={s} className="flex justify-between text-sm text-forest"><span>{s}</span><strong>{report.byStatus[s] || 0}</strong></li>
          ))}
        </ul>
      </section>

      <section className="bg-white rounded-2xl border border-[#203c32]/10 p-5">
        <h2 className="font-display text-forest text-2xl">Plantas mais vendidas</h2>
        {report.topPlants.length === 0 && <p className="text-forest/70 text-sm mt-2">Nenhuma planta registrada nos pedidos.</p>}
        <ul className="mt-3 space-y-1.5">
          {report.topPlants.map((p) => (
            <li key={p.name} className="flex justify-between text-sm text-forest"><span>{p.qty}x {p.name}</span><strong>{brl(p.total)}</strong></li>
          ))}
        </ul>
      </section>
      <p className="text-xs text-forest/60">Valores calculados só dos pedidos registrados no painel.</p>
    </div>
  );
}

// --- Clientes (v3) ---
function CustomersTab() {
  const [orders, setOrders] = useState(null);

  useEffect(() => {
    loadOrders().then(setOrders).catch(() => setOrders([]));
  }, []);

  const customers = useMemo(() => deriveCustomers(orders ?? []), [orders]);

  if (orders === null) return <p className="text-forest/70 text-sm py-6 mt-4">Carregando clientes…</p>;
  if (customers.length === 0) {
    return (
      <div className="mt-4">
        <Empty title="Nenhum cliente registrado ainda" text="Os clientes aparecem aqui a partir dos pedidos registrados na aba Pedidos." />
      </div>
    );
  }

  return (
    <div className="mt-4">
      <ul className="space-y-2">
        {customers.map((c) => (
          <li key={c.phone || c.name} data-testid={`admin-customer-${c.phone || c.name}`} className="bg-white rounded-2xl border border-[#203c32]/10 p-4 flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="font-display text-forest text-lg leading-tight">{c.name}</p>
              <p className="text-xs text-forest/70">{c.phone || "sem telefone"}{c.lastDate ? ` · última compra ${c.lastDate}` : ""}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="font-display text-forest text-xl">{brl(c.total)}</p>
              <p className="text-xs text-forest/70">{c.count} pedido{c.count > 1 ? "s" : ""}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// --- Automações (v3) ---
function AutomationsTab({ plants }) {
  const [s, setS] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadSettings().then(setS);
  }, []);

  const soldOut = useMemo(() => (plants ?? []).filter((p) => p.available === false), [plants]);
  const lowStock = useMemo(
    () => (plants ?? []).filter((p) => p.available !== false && typeof p.stock === "number" && p.stock > 0 && p.stock <= 5),
    [plants]
  );

  const saveReminder = async () => {
    setSaving(true);
    try {
      await saveSettings(s);
      toast.success(isDemo() ? "Salvo neste navegador (modo demonstração)" : "Lembrete salvo");
    } catch (e) {
      toast.error(errMsg(e));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mt-4 space-y-4">
      <section className="bg-white rounded-2xl border border-[#203c32]/10 p-5">
        <h2 className="font-display text-forest text-2xl flex items-center gap-2"><Bell className="w-5 h-5 text-vivo" /> Alerta de estoque baixo</h2>
        <p className="text-forest/70 text-sm mt-1">“Estoque baixo” são as plantas com 1 a 5 mudas — as mesmas que a loja mostra como “últimas unidades”.</p>
        {soldOut.length === 0 && lowStock.length === 0 && (
          <p className="text-forest/70 text-sm mt-3">Tudo certo: nenhuma planta esgotada e nenhuma com estoque baixo.</p>
        )}
        {soldOut.length > 0 && (
          <div className="mt-3">
            <p className="font-mono text-[11px] uppercase tracking-widest text-red-700">Esgotadas ({soldOut.length})</p>
            <ul className="mt-1.5 space-y-1">{soldOut.map((p) => <li key={p.id} className="text-sm text-forest">{p.name}</li>)}</ul>
          </div>
        )}
        {lowStock.length > 0 && (
          <div className="mt-3">
            <p className="font-mono text-[11px] uppercase tracking-widest text-amber-700">Estoque baixo — 1 a 5 mudas ({lowStock.length})</p>
            <ul className="mt-1.5 space-y-1">{lowStock.map((p) => <li key={p.id} className="text-sm text-forest flex justify-between"><span>{p.name}</span><strong>restam {p.stock}</strong></li>)}</ul>
          </div>
        )}
      </section>

      <section className="bg-white rounded-2xl border border-[#203c32]/10 p-5">
        <h2 className="font-display text-forest text-2xl">Lembrete de carrinho abandonado</h2>
        <p className="text-forest/70 text-sm mt-1">
          O envio automático pelo WhatsApp precisa da API do WhatsApp Business, que não está conectada. Por enquanto, o painel só guarda o modelo da mensagem — o envio continua manual.
        </p>
        {!s && <p className="text-forest/70 text-sm py-4">Carregando…</p>}
        {s && (
          <div className="mt-4 space-y-3">
            <label className="flex items-center gap-3 text-forest text-sm">
              <input data-testid="admin-reminder-enabled" type="checkbox" checked={!!s.cartReminder?.enabled} onChange={(e) => setS({ ...s, cartReminder: { ...s.cartReminder, enabled: e.target.checked } })} className="w-5 h-5 accent-[#61785d]" />
              Lembrete ativado (quando o envio automático existir)
            </label>
            <label className="block">
              <span className="block font-mono text-[11px] uppercase tracking-widest text-emerald-700 mb-1.5">Modelo da mensagem</span>
              <textarea data-testid="admin-reminder-message" value={s.cartReminder?.message || ""} onChange={(e) => setS({ ...s, cartReminder: { ...s.cartReminder, message: e.target.value } })} rows={3} className={input} />
            </label>
            <button data-testid="admin-reminder-save-btn" disabled={saving} onClick={saveReminder} className="w-full h-12 rounded-full bg-vivo text-white font-semibold hover:bg-forest transition-colors flex items-center justify-center gap-2">
              {saving && <Loader2 className="w-4 h-4 animate-spin" />} Salvar lembrete
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

// --- Pagamento / Mercado Pago (v3) ---
function PaymentTab() {
  return (
    <div className="mt-4 space-y-4">
      <section className="bg-white rounded-2xl border border-[#203c32]/10 p-5">
        <h2 className="font-display text-forest text-2xl flex items-center gap-2"><CreditCard className="w-5 h-5 text-vivo" /> Mercado Pago — não conectado</h2>
        <p className="text-forest/70 text-sm mt-2 leading-relaxed">
          O checkout da loja continua como hoje: o cliente monta o pedido no site e finaliza em um dos dois WhatsApps, pagando com Pix combinado no chat.
        </p>
        <p className="text-forest/70 text-sm mt-2 leading-relaxed">
          Para conectar o Mercado Pago (Pix automático e cartão em até 3x, com confirmação automática do pedido), é preciso a conta do Mercado Pago da loja. Quando quiser conectar, é só avisar — a integração é feita aqui, sem mexer na loja.
        </p>
      </section>
    </div>
  );
}

export default function AdminDashboard() {
  const nav = useNavigate();
  const [plants, setPlants] = useState(null);
  const [editing, setEditing] = useState(null);
  const [creating, setCreating] = useState(false);
  const [tab, setTab] = useState("plantas");
  const [query, setQuery] = useState("");
  const [genus, setGenus] = useState("todas");
  const demo = isDemo();

  // Nome da planta de cada foto local — o seletor de foto do formulário
  // mostra a planta (não uma grade anônima). Vem das plantas carregadas
  // (API, com as fotos resolvidas) e, por segurança, do catálogo local.
  const photoLabels = useMemo(() => {
    const map = {};
    const addFrom = (list) => {
      (list || []).forEach((p) => {
        const img = p?.img;
        if (!img || typeof img !== "string") return;
        const idx = img.indexOf("images/plants/");
        if (idx < 0) return;
        const file = img.slice(idx + "images/plants/".length).split(/[?#]/)[0];
        if (file && !map[file]) map[file] = p.name;
      });
    };
    addFrom(plants);
    addFrom(PLANTS.map(withExtras));
    return map;
  }, [plants]);

  const load = useCallback(() => {
    loadAdminPlants().then(setPlants).catch(() => setPlants([]));
  }, []);

  useEffect(() => {
    if (!isAuthed()) {
      nav("/admin/login");
      return;
    }
    load();
  }, [load, nav]);

  const summary = useMemo(() => {
    const list = plants ?? [];
    return {
      total: list.length,
      inStock: list.filter((p) => p.available !== false).length,
      soldOut: list.filter((p) => p.available === false).length,
      promo: list.filter((p) => p.oldPrices && Object.keys(p.oldPrices).length > 0).length,
    };
  }, [plants]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (plants ?? []).filter((p) => {
      if (genus !== "todas" && genusOf(p) !== genus) return false;
      if (!q) return true;
      return `${p.name} ${p.popular || ""}`.toLowerCase().includes(q);
    });
  }, [plants, query, genus]);

  const toggle = async (p) => {
    try {
      await savePlant(p.id, { available: p.available === false });
      toast.success(p.available === false ? "Marcada como em estoque" : "Marcada como esgotada");
      load();
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  const logout = () => {
    logoutAdmin();
    nav("/admin/login");
  };

  const tabBtn = (id, label, Icon) => (
    <button
      key={id}
      data-testid={`admin-tab-${id}`}
      onClick={() => setTab(id)}
      className={`h-10 px-5 rounded-full text-sm font-semibold transition-colors flex items-center gap-1.5 ${tab === id ? "bg-forest text-white" : "bg-white text-forest border border-[#203c32]/15 hover:bg-mint"}`}
    >
      {Icon && <Icon className="w-4 h-4" />}{label}
    </button>
  );

  return (
    <div className="min-h-screen bg-mint font-body">
      <header className="bg-white border-b border-[#203c32]/10">
        <div className="max-w-4xl mx-auto px-5 h-16 flex items-center justify-between">
          <Logo />
          <div className="flex items-center gap-1">
            <Link to="/" data-testid="admin-view-site" className="p-2 rounded-full hover:bg-mint text-forest" aria-label="Ver site"><ExternalLink className="w-4 h-4" /></Link>
            <button data-testid="admin-logout-btn" onClick={logout} className="p-2 rounded-full hover:bg-mint text-forest" aria-label="Sair"><LogOut className="w-4 h-4" /></button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-5 py-8">
        {demo && (
          <div data-testid="admin-demo-banner" className="mb-6 bg-amber-100 border border-amber-300 text-amber-900 rounded-2xl px-4 py-3 text-sm">
            <strong>Modo demonstração.</strong> Dá para ver e testar tudo, mas as edições ficam só neste navegador e não alteram a loja. Para valer de verdade, entre com a senha do admin.
          </div>
        )}

        <h1 className="font-display text-forest text-4xl">Painel do dono</h1>
        <p className="text-forest/70 text-sm mt-1">Gerencie as mudas, os pedidos e as configurações da loja, sem tocar em código.</p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mt-6">
          <Card testid="admin-summary-total" label="Plantas" value={summary.total} />
          <Card testid="admin-summary-instock" label="Em estoque" value={summary.inStock} />
          <Card testid="admin-summary-soldout" label="Esgotadas" value={summary.soldOut} />
          <Card testid="admin-summary-promo" label="Em promoção" value={summary.promo} />
        </div>

        <div className="flex gap-2 mt-6 flex-wrap">
          {tabBtn("plantas", "Plantas")}
          {tabBtn("pedidos", "Pedidos", Package)}
          {tabBtn("relatorio", "Relatório", BarChart3)}
          {tabBtn("clientes", "Clientes", Users)}
          {tabBtn("automacoes", "Automações", Bell)}
          {tabBtn("pagamento", "Pagamento", CreditCard)}
          {tabBtn("config", "Configurações")}
        </div>

        {tab === "plantas" && (
          <div className="mt-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-forest/50 absolute left-4 top-1/2 -translate-y-1/2" />
                <input data-testid="admin-search-input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar planta…" className={`${input} pl-11`} />
              </div>
              <button data-testid="admin-new-plant-btn" onClick={() => setCreating(true)} className="h-12 px-5 rounded-full bg-vivo text-white text-sm font-semibold hover:bg-forest transition-colors flex items-center gap-1.5 shrink-0">
                <Plus className="w-4 h-4" /> Nova planta
              </button>
            </div>
            <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
              <button data-testid="admin-genus-todas" onClick={() => setGenus("todas")} className={`h-9 px-4 rounded-full text-xs font-semibold whitespace-nowrap ${genus === "todas" ? "bg-forest text-white" : "bg-white text-forest border border-[#203c32]/15"}`}>Todas</button>
              {GENERA.map((g) => (
                <button key={g.id} data-testid={`admin-genus-${g.id}`} onClick={() => setGenus(g.id)} className={`h-9 px-4 rounded-full text-xs font-semibold whitespace-nowrap ${genus === g.id ? "bg-forest text-white" : "bg-white text-forest border border-[#203c32]/15"}`}>{g.label}</button>
              ))}
            </div>
            <p data-testid="admin-plant-count" className="text-forest/70 text-sm mt-4 mb-2">
              {plants ? `${filtered.length} de ${plants.length} plantas` : "Carregando…"}
            </p>
            <ul className="space-y-2">
              {filtered.map((p) => <Item key={p.id} p={p} onEdit={setEditing} onToggle={toggle} />)}
            </ul>
            {plants && filtered.length === 0 && <p className="text-forest/70 text-sm py-6 text-center">Nenhuma planta encontrada.</p>}
          </div>
        )}

        {tab === "pedidos" && <OrdersTab plants={plants} />}
        {tab === "relatorio" && <ReportTab />}
        {tab === "clientes" && <CustomersTab />}
        {tab === "automacoes" && <AutomationsTab plants={plants} />}
        {tab === "pagamento" && <PaymentTab />}
        {tab === "config" && <div className="mt-4"><SettingsTab /></div>}
      </main>
      {(editing || creating) && (
        <PlantForm
          plant={editing}
          isNew={creating}
          photoLabels={photoLabels}
          onClose={() => { setEditing(null); setCreating(false); }}
          onSaved={() => { setEditing(null); setCreating(false); load(); }}
        />
      )}
    </div>
  );
}
