// Aplica as configurações salvas no painel do dono à loja pública.
//
// Na abertura do site, busca GET /api/admin/settings (público) e, quando
// houver valores salvos, sobrescreve os padrões de STORE (WhatsApps) e da
// tabela de frete. Sem resposta do backend (ou sem nada salvo), os padrões
// continuam valendo — a loja não muda de comportamento.

import { STORE } from "../data/plants";
import { setFreightTable } from "./freight";
import { loadSettings } from "./admin";

let applied = false;

export async function applyStoreSettings() {
  if (applied) return;
  applied = true;
  try {
    const s = await loadSettings();
    if (s.whatsapp) {
      STORE.whatsapp = s.whatsapp;
      STORE.whatsappDisplay = s.whatsappDisplay || STORE.whatsappDisplay;
    }
    if (s.whatsapp2) {
      STORE.whatsapp2 = s.whatsapp2;
      STORE.whatsapp2Display = s.whatsapp2Display || STORE.whatsapp2Display;
    }
    if (s.freight) setFreightTable(s.freight);
  } catch {
    // Sem configurações: os padrões continuam valendo.
  }
}
