export const brl = (n) => (typeof n === "number" ? n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) : "");

// Ordem das variantes no seletor de tamanho do card.
export const SIZE_ORDER = ["P", "M", "G", "GG", "Cuia", "Tutor", "Tutor G"];

export const sortedVariants = (prices) =>
  Object.keys(prices || {}).sort((a, b) => SIZE_ORDER.indexOf(a) - SIZE_ORDER.indexOf(b));

// Desconto % a partir do preço antigo e do atual (arredondado).
export const offPct = (oldPrice, price) =>
  oldPrice && oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : 0;
