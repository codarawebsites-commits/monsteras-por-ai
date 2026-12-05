// Tabela fixa de frete — Monsteras por aí
// Origem: Goiatuba-GO, CEP 75604-188. Sem contrato com os Correios: valores fixos
// definidos pela loja, por faixa de distância (cidades próximas) e pelo maior porte
// do pedido. Frete cobrado UMA vez por pedido, conforme o maior tamanho no carrinho.
// Goiatuba (CEP com prefixo 7560) tem frete grátis e retirada grátis.

export const ORIGIN_CEP = "75604-188";

// Preço do frete por faixa e por maior porte do pedido (valores em R$).
// A tabela pode ser substituída pela que o dono salva no painel (veja
// lib/settings.js); sem nada salvo, valem estes valores padrão.
export let FREIGHT_TABLE = {
  A: { label: "Cidades vizinhas (até ~60 km)", cities: "Morrinhos, Pontalina e região", P: 9.9, M: 14.9, G: 19.9, GG: 29.9 },
  B: { label: "Até ~120 km", cities: "Itumbiara, Caldas Novas, Acreúna", P: 14.9, M: 19.9, G: 24.9, GG: 39.9 },
  C: { label: "Até ~200 km", cities: "Rio Verde, Goiânia, Quirinópolis, Santa Helena de Goiás", P: 19.9, M: 24.9, G: 34.9, GG: 49.9 },
  D: { label: "Acima de ~200 km", cities: "Jataí, Catalão, Anápolis, Uberlândia e demais localidades", P: 24.9, M: 34.9, G: 44.9, GG: 59.9 },
};

export function setFreightTable(table) {
  if (table && typeof table === "object") FREIGHT_TABLE = { ...FREIGHT_TABLE, ...table };
}

// Variantes que não são tamanho (cuia/tutor) equivalem a um porte para o frete.
export const VARIANT_TIER = { P: "P", M: "M", G: "G", GG: "GG", Cuia: "M", Tutor: "G", "Tutor G": "G" };
const TIER_RANK = { P: 0, M: 1, G: 2, GG: 3 };

export const largestTier = (variants) => {
  let best = "P";
  for (const v of variants || []) {
    const t = VARIANT_TIER[v] || "P";
    if (TIER_RANK[t] > TIER_RANK[best]) best = t;
  }
  return best;
};

// Mapeia o CEP (só dígitos) para a faixa de distância + cidade (quando conhecida).
export function bandForCep(digits) {
  const cep = (digits || "").replace(/\D/g, "");
  if (cep.length !== 8) return { error: "Informe um CEP válido com 8 dígitos." };
  if (cep.startsWith("7560")) return { band: "GOIATUBA", city: "Goiatuba", free: true };
  if (cep.startsWith("7562")) return { band: "A", city: "Pontalina" };
  if (cep.startsWith("7565")) return { band: "A", city: "Morrinhos" };
  if (cep.startsWith("7569")) return { band: "B", city: "Caldas Novas" };
  if (cep.startsWith("756")) return { band: "A", city: "Região de Goiatuba" };
  if (cep.startsWith("755")) return { band: "B", city: "Itumbiara" };
  if (cep.startsWith("757")) return { band: "D", city: "Catalão" };
  if (cep.startsWith("7580")) return { band: "D", city: "Jataí" };
  if (cep.startsWith("7586")) return { band: "C", city: "Quirinópolis" };
  if (cep.startsWith("758")) return { band: "D", city: "Região de Jataí" };
  if (cep.startsWith("7590")) return { band: "C", city: "Rio Verde" };
  if (cep.startsWith("7592")) return { band: "C", city: "Santa Helena de Goiás" };
  if (cep.startsWith("7596")) return { band: "B", city: "Acreúna" };
  if (cep.startsWith("759")) return { band: "C", city: "Região de Rio Verde" };
  if (cep.startsWith("74")) return { band: "C", city: "Goiânia" };
  if (cep.startsWith("384")) return { band: "D", city: "Uberlândia" };
  if (cep.startsWith("75")) return { band: "D", city: "Anápolis e região" };
  return { band: "D", city: "Demais localidades" };
}

// Calcula o frete de um pedido. `variants` = lista das variantes dos itens.
// Retorna { free, price, city, band, label } ou { error }.
export function calcFreight(cepDigits, variants) {
  const found = bandForCep(cepDigits);
  if (found.error) return found;
  if (found.free) {
    return { free: true, price: 0, city: found.city, band: "GOIATUBA", label: "Frete grátis — Goiatuba" };
  }
  const tier = largestTier(variants);
  const table = FREIGHT_TABLE[found.band];
  return {
    free: false,
    price: table[tier],
    city: found.city,
    band: found.band,
    label: `Frete para ${found.city} (${table.label}) — porte ${tier}`,
  };
}
