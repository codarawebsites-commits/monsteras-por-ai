// Painel do dono — autenticação simples, modo demonstração e persistência.
//
// Login real: POST /api/admin/login com a senha do admin (variável de ambiente
// ADMIN_PASSWORD no backend). O token é a própria senha, enviada no header
// Authorization: Bearer <senha>. Nenhuma senha é inventada ou escrita no código.
//
// Modo demonstração: quando o backend diz que não há senha configurada (503),
// quando o endpoint ainda não existe no servidor (404) ou quando o backend
// não responde, o painel abre em demonstração — com aviso visível — e as
// edições ficam só neste navegador (localStorage), sem alterar a loja.

import { api } from "./api";
import { PLANTS, withExtras } from "../data/plants";

export const ADMIN_TOKEN_KEY = "mpa_admin_token";
export const ADMIN_DEMO_KEY = "mpa_admin_demo";
const DEMO_OVERRIDES_KEY = "mpa_admin_demo_overrides_v1";
const DEMO_SETTINGS_KEY = "mpa_admin_demo_settings_v1";
const DEMO_ORDERS_KEY = "mpa_admin_demo_orders_v3";
const DEMO_CREATED_KEY = "mpa_admin_demo_created_v1";

// Credenciais do modo demonstração, injetadas SÓ na hora do build da prévia
// (REACT_APP_DEMO_ADMIN_USER / REACT_APP_DEMO_ADMIN_PASS). Nunca aparecem
// no código-fonte. O build de produção nunca recebe essas variáveis.
const DEMO_USER = process.env.REACT_APP_DEMO_ADMIN_USER || "";
const DEMO_PASS = process.env.REACT_APP_DEMO_ADMIN_PASS || "";
export const ADMIN_USERNAME = "monsteras";

// Mesmos valores padrão do backend (DEFAULT_SETTINGS em shop.py) e do
// frontend (freight.js / plants.js STORE). A loja pública usa estes valores
// quando nada foi salvo no painel.
export const DEFAULT_SETTINGS = {
  whatsapp: "5564992998746",
  whatsappDisplay: "(64) 99299-8746",
  whatsapp2: "5511970747615",
  whatsapp2Display: "(11) 97074-7615",
  freight: {
    A: { label: "Cidades vizinhas (até ~60 km)", cities: "Morrinhos, Pontalina e região", P: 9.9, M: 14.9, G: 19.9, GG: 29.9 },
    B: { label: "Até ~120 km", cities: "Itumbiara, Caldas Novas, Acreúna", P: 14.9, M: 19.9, G: 24.9, GG: 39.9 },
    C: { label: "Até ~200 km", cities: "Rio Verde, Goiânia, Quirinópolis, Santa Helena de Goiás", P: 19.9, M: 24.9, G: 34.9, GG: 49.9 },
    D: { label: "Acima de ~200 km", cities: "Jataí, Catalão, Anápolis, Uberlândia e demais localidades", P: 24.9, M: 34.9, G: 44.9, GG: 59.9 },
  },
  freePickup: true,
  // Lembrete de carrinho abandonado: só modelo de mensagem + liga/desliga.
  // O envio automático precisa da API do WhatsApp Business (não conectada).
  cartReminder: {
    enabled: false,
    message: "Oi! Você deixou umas mudinhas no carrinho da Monsteras por aí 🌿 Quer finalizar seu pedido? Chama a gente no WhatsApp!",
  },
};

const adminHeaders = () => ({
  Authorization: `Bearer ${localStorage.getItem(ADMIN_TOKEN_KEY) || ""}`,
});

// Tenta o login real. Sucesso → { demo: false }. Backend sem senha (503),
// endpoint ainda não publicado (404) ou sem resposta → entra em demonstração
// quando as credenciais batem com as de demonstração do build (ou, no build
// sem elas, como antes). Usuário ou senha errados (401) → lança o erro.
export async function adminLogin(username, password) {
  try {
    const { data } = await api.post("/admin/login", { username, password });
    localStorage.setItem(ADMIN_TOKEN_KEY, data.token);
    sessionStorage.removeItem(ADMIN_DEMO_KEY);
    return { demo: false };
  } catch (e) {
    const status = e?.response?.status;
    if (status === 401) throw e;
    if (status === 503 || status === 404 || !e?.response) {
      if (DEMO_USER && DEMO_PASS) {
        if (username === DEMO_USER && password === DEMO_PASS) {
          enterDemo();
          return { demo: true };
        }
        throw { wrong: true };
      }
      enterDemo();
      return { demo: true };
    }
    throw e;
  }
}

export function enterDemo() {
  sessionStorage.setItem(ADMIN_DEMO_KEY, "1");
  localStorage.removeItem(ADMIN_TOKEN_KEY);
}

export function isDemo() {
  return sessionStorage.getItem(ADMIN_DEMO_KEY) === "1";
}

export function isAuthed() {
  return !!localStorage.getItem(ADMIN_TOKEN_KEY) || isDemo();
}

export function logoutAdmin() {
  localStorage.removeItem(ADMIN_TOKEN_KEY);
  sessionStorage.removeItem(ADMIN_DEMO_KEY);
}

// --- Edições em modo demonstração (só neste navegador) ---
export function loadDemoOverrides() {
  try {
    return JSON.parse(localStorage.getItem(DEMO_OVERRIDES_KEY) || "{}");
  } catch {
    return {};
  }
}

export function saveDemoOverride(id, patch) {
  const all = loadDemoOverrides();
  all[id] = { ...(all[id] || {}), ...patch };
  try {
    localStorage.setItem(DEMO_OVERRIDES_KEY, JSON.stringify(all));
  } catch {}
}

export function applyDemoOverrides(plants) {
  const ov = loadDemoOverrides();
  return plants.map((p) => (ov[p.id] ? { ...p, ...ov[p.id] } : p));
}

export function loadDemoSettings() {
  try {
    return JSON.parse(localStorage.getItem(DEMO_SETTINGS_KEY) || "null");
  } catch {
    return null;
  }
}

// --- Plantas criadas em modo demonstração (só neste navegador) ---
// A planta criada no painel precisa aparecer no catálogo da loja na prévia:
// o catálogo (Catalog.jsx) lê esta lista quando está em demonstração.
export function loadDemoCreatedPlants() {
  try {
    const list = JSON.parse(localStorage.getItem(DEMO_CREATED_KEY) || "[]");
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function saveDemoCreatedPlants(list) {
  try {
    localStorage.setItem(DEMO_CREATED_KEY, JSON.stringify(list));
  } catch {}
}

function saveDemoCreatedPlant(plant) {
  const list = loadDemoCreatedPlants();
  const i = list.findIndex((p) => p.id === plant.id);
  if (i >= 0) list[i] = { ...list[i], ...plant };
  else list.push(plant);
  saveDemoCreatedPlants(list);
  return plant;
}

// --- Plantas ---
export async function savePlant(id, patch) {
  if (isDemo()) {
    // Planta criada em demonstração: edita a planta criada, não o override.
    if (String(id || "").startsWith("demo-")) {
      saveDemoCreatedPlant({ id, ...patch });
      return { ...patch, id };
    }
    saveDemoOverride(id, patch);
    return { ...patch, id };
  }
  const { data } = await api.put(`/plants/${id}`, patch, { headers: adminHeaders() });
  return data;
}

// Cria uma planta nova. No modo real, POST /admin/plants (token simples);
// em demonstração, salva na lista de criadas deste navegador.
export async function createPlant(body) {
  if (isDemo()) {
    const created = {
      ...body,
      id: `demo-${Date.now().toString(36)}`,
      createdAt: new Date().toISOString(),
    };
    saveDemoCreatedPlant(created);
    return created;
  }
  const { data } = await api.post("/admin/plants", body, { headers: adminHeaders() });
  return data;
}

// Foto da planta enviada do aparelho. No modo real, sobe para o backend
// (POST /admin/upload, token simples) e devolve a URL servida por ele.
// Em demonstração não há backend novo publicado: a foto é reduzida no
// navegador (máx. 800 px, JPEG) e guardada como data URL na planta —
// nunca finge que subiu para o servidor.
export async function uploadPhoto(file) {
  if (!file) throw new Error("Escolha uma foto");
  if (isDemo()) {
    return fileToDataUrl(file, 800);
  }
  const form = new FormData();
  form.append("file", file);
  const { data } = await api.post("/admin/upload", form, { headers: adminHeaders() });
  return data.url;
}

// Reduz a imagem no navegador e devolve uma data URL JPEG.
// Serve para a foto enviada em modo demonstração caber no localStorage.
function fileToDataUrl(file, maxDim = 800) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Não consegui ler essa foto"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Não consegui abrir essa foto"));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        canvas.toBlob(
          (blob) => {
            if (!blob) return reject(new Error("Não consegui processar essa foto"));
            const r2 = new FileReader();
            r2.onerror = () => reject(new Error("Não consegui processar essa foto"));
            r2.onload = () => resolve(String(r2.result));
            r2.readAsDataURL(blob);
          },
          "image/jpeg",
          0.82
        );
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

// Carrega o catálogo real da API; se o backend não responder, usa as plantas
// do frontend como segurança. As edições de demonstração são aplicadas por cima
// e as plantas criadas em demonstração entram no fim da lista.
export async function loadAdminPlants() {
  let list;
  try {
    const r = await api.get("/plants");
    list = (Array.isArray(r.data) ? r.data : []).map((p) => withExtras(p, p.img));
  } catch {
    list = PLANTS.map(withExtras);
  }
  const withOv = applyDemoOverrides(list);
  const created = loadDemoCreatedPlants()
    .map((p) => withExtras(p, p.img))
    .filter((p) => !withOv.some((q) => q.id === p.id));
  return [...withOv, ...applyDemoOverrides(created)];
}

// --- Configurações da loja ---
export async function loadSettings() {
  const merge = (data) => ({
    ...DEFAULT_SETTINGS,
    ...data,
    freight: { ...DEFAULT_SETTINGS.freight, ...(data.freight || {}) },
    cartReminder: { ...DEFAULT_SETTINGS.cartReminder, ...(data.cartReminder || {}) },
  });
  if (isDemo()) {
    const demo = loadDemoSettings();
    return demo ? merge(demo) : { ...DEFAULT_SETTINGS };
  }
  try {
    const { data } = await api.get("/admin/settings");
    return merge(data);
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export async function saveSettings(settings) {
  if (isDemo()) {
    try {
      localStorage.setItem(DEMO_SETTINGS_KEY, JSON.stringify(settings));
    } catch {}
    return settings;
  }
  const { data } = await api.put("/admin/settings", settings, { headers: adminHeaders() });
  return data;
}

// --- Sincronização do banco (botão do painel) ---
// Roda no próprio backend a mesma lógica do scripts/sync_plants.py
// (preços, imagens, notas e potes do seed; removidas marcadas como apagadas).
// Devolve { inserted, updated, removed, active }.
// Em modo demonstração não há backend novo publicado: nunca finge que
// sincronizou — lança { demo: true } e quem chama mostra o aviso.
export async function syncDatabase() {
  if (isDemo()) {
    throw { demo: true };
  }
  const { data } = await api.post("/admin/sync", {}, { headers: adminHeaders() });
  return data;
}

// --- Pedidos (painel v3) ---
// Os pedidos chegam pelo WhatsApp e o dono registra aqui. Começa vazio:
// nenhum pedido, cliente ou venda é inventado.
export const ORDER_STATUSES = ["Novo", "Pago", "Enviado", "Entregue"];

export function orderTotal(order) {
  return (order.items || []).reduce((acc, it) => acc + (Number(it.price) || 0) * (Number(it.qty) || 0), 0);
}

export function orderShortId(id) {
  return String(id || "").slice(0, 6).toUpperCase();
}

function loadDemoOrders() {
  try {
    const list = JSON.parse(localStorage.getItem(DEMO_ORDERS_KEY) || "[]");
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function saveDemoOrders(list) {
  try {
    localStorage.setItem(DEMO_ORDERS_KEY, JSON.stringify(list));
  } catch {}
}

export async function loadOrders() {
  if (isDemo()) return loadDemoOrders().sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
  try {
    const { data } = await api.get("/admin/orders");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function saveOrder(order) {
  const body = {
    customerName: order.customerName,
    customerPhone: order.customerPhone,
    items: order.items,
    status: order.status || "Novo",
    notes: order.notes || "",
    date: order.date || "",
  };
  if (isDemo()) {
    const list = loadDemoOrders();
    if (order.id) {
      const i = list.findIndex((o) => o.id === order.id);
      const updated = { ...order, ...body, total: orderTotal({ ...order, ...body }) };
      if (i >= 0) list[i] = updated;
      else list.unshift(updated);
      saveDemoOrders(list);
      return updated;
    }
    const created = {
      ...body,
      id: `demo-${Date.now().toString(36)}`,
      total: orderTotal(body),
      createdAt: new Date().toISOString(),
    };
    list.unshift(created);
    saveDemoOrders(list);
    return created;
  }
  if (order.id) {
    const { data } = await api.put(`/admin/orders/${order.id}`, body, { headers: adminHeaders() });
    return data;
  }
  const { data } = await api.post("/admin/orders", body, { headers: adminHeaders() });
  return data;
}

// --- Relatório de vendas (só dos pedidos registrados) ---
export function computeReport(orders) {
  const list = orders || [];
  const totalSold = list.reduce((acc, o) => acc + (Number(o.total) || orderTotal(o)), 0);
  const byStatus = {};
  ORDER_STATUSES.forEach((s) => { byStatus[s] = 0; });
  list.forEach((o) => { if (byStatus[o.status] !== undefined) byStatus[o.status] += 1; });
  const plantMap = new Map();
  list.forEach((o) => {
    (o.items || []).forEach((it) => {
      const key = it.plantId || it.name;
      const cur = plantMap.get(key) || { name: it.name, qty: 0, total: 0 };
      cur.qty += Number(it.qty) || 0;
      cur.total += (Number(it.price) || 0) * (Number(it.qty) || 0);
      plantMap.set(key, cur);
    });
  });
  const topPlants = [...plantMap.values()].sort((a, b) => b.qty - a.qty).slice(0, 5);
  return {
    totalSold,
    count: list.length,
    avgTicket: list.length ? totalSold / list.length : 0,
    byStatus,
    topPlants,
  };
}

// --- Clientes (derivados dos pedidos registrados) ---
export function deriveCustomers(orders) {
  const map = new Map();
  (orders || []).forEach((o) => {
    const phone = String(o.customerPhone || "").replace(/\D/g, "");
    const key = phone || `nome:${String(o.customerName || "").trim().toLowerCase()}`;
    const cur = map.get(key) || { name: o.customerName, phone: o.customerPhone, count: 0, total: 0, lastDate: "" };
    cur.count += 1;
    cur.total += Number(o.total) || orderTotal(o);
    if (String(o.date || "") > String(cur.lastDate || "")) cur.lastDate = o.date;
    map.set(key, cur);
  });
  return [...map.values()].sort((a, b) => b.total - a.total);
}

// Mensagem pronta para o cliente ao mudar o status do pedido.
// O painel só prepara e copia o texto — não envia nada sozinho.
export function buildOrderMessage(order) {
  const items = (order.items || []).map((it) => `• ${it.qty}x ${it.name}${it.size ? ` (${it.size})` : ""}`).join("\n");
  const total = (Number(order.total) || orderTotal(order)).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  return [
    `Olá, ${order.customerName}! 🌿`,
    `Seu pedido #${orderShortId(order.id)} na Monsteras por aí está: ${order.status}.`,
    items,
    `Total: ${total}`,
    "Obrigado pela preferência!",
  ].join("\n");
}
