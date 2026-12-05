import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { brl } from "../lib/format";
import { STORE, waOrderLink } from "../data/plants";

const CartContext = createContext(null);
const STORAGE_KEY = "mpa_cart_v1";

export const useCart = () => useContext(CartContext);

// Monta a mensagem do pedido para o WhatsApp, já pedindo a chave Pix.
export const buildOrderMessage = ({ items, subtotal, freight, total, name, mode, cep, freightLabel }) => {
  const lines = ["Olá, Monsteras por aí! Quero fazer um pedido:", ""];
  for (const it of items) {
    lines.push(`• ${it.name} (${it.variant}) — ${it.qty}x ${brl(it.price)} = ${brl(it.price * it.qty)}`);
  }
  lines.push("", `Subtotal: ${brl(subtotal)}`);
  if (mode === "retirada") {
    lines.push("Frete: Grátis — retirada em Goiatuba");
  } else if (freight && freight.free) {
    lines.push("Frete: Grátis — Goiatuba");
  } else if (freight) {
    lines.push(`Frete (${freightLabel || "entrega"}): ${brl(freight.price)}`);
  }
  lines.push(`Total: ${brl(total)}`, "");
  if (name) lines.push(`Nome: ${name}`);
  if (mode === "retirada") {
    lines.push("Entrega: retirada em Goiatuba");
  } else if (cep) {
    lines.push(`Entrega: CEP ${cep}`);
  }
  lines.push("", "Por favor, me envie a chave Pix para eu efetuar o pagamento. Obrigado(a)!");
  return lines.join("\n");
};

export const orderLinks = (order) => ({
  goiania64: waOrderLink(STORE.whatsapp, buildOrderMessage(order)),
  sp11: waOrderLink(STORE.whatsapp2, buildOrderMessage(order)),
});

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items]);

  const addItem = useCallback((plant, variant, price) => {
    setItems((prev) => {
      const key = `${plant.id}::${variant}`;
      const found = prev.find((i) => i.key === key);
      if (found) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { key, id: plant.id, name: plant.name, variant, price, qty: 1, img: plant.img }];
    });
  }, []);

  const updateQty = useCallback((key, qty) => {
    setItems((prev) =>
      qty <= 0 ? prev.filter((i) => i.key !== key) : prev.map((i) => (i.key === key ? { ...i, qty } : i))
    );
  }, []);

  const removeItem = useCallback((key) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const subtotal = useMemo(() => items.reduce((s, i) => s + i.price * i.qty, 0), [items]);
  const count = useMemo(() => items.reduce((s, i) => s + i.qty, 0), [items]);

  const value = useMemo(
    () => ({ items, addItem, updateQty, removeItem, clear, subtotal, count, open, setOpen }),
    [items, addItem, updateQty, removeItem, clear, subtotal, count, open]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
