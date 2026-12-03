import { useRef, useState, useEffect } from "react";
import { Sparkles, Send, Leaf, Loader2 } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { BACKEND } from "../lib/api";
import { PLANTS } from "../data/plants";

const SUGGESTIONS = [
  "Tenho pouca luz em casa",
  "Quero algo fácil de cuidar",
  "Espaço pequeno, vaso na estante",
  "Pet-friendly e resistente",
];

const getSession = () => {
  let s = localStorage.getItem("mpa_assist_session");
  if (!s) {
    s = (crypto.randomUUID ? crypto.randomUUID() : `s-${Date.now()}-${Math.random().toString(36).slice(2)}`);
    localStorage.setItem("mpa_assist_session", s);
  }
  return s;
};

const localRecommendation = (message) => {
  const query = message.toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (/pet|cachorro|cao|gato|gatinho/.test(query)) {
    return "Não consigo confirmar quais plantas são seguras para cães e gatos. Posso ajudar a escolher pela luz e pelo espaço, mas confirme a segurança com seu veterinário e mantenha as plantas fora do alcance dos animais.";
  }
  if (/pouca luz|luz baixa|sem luz|escuro/.test(query)) {
    return "As plantas do nosso catálogo precisam de alguma luz natural indireta. Se o espaço for escuro, aproximar o vaso de uma janela costuma ajudar. Você tem uma janela por perto e quanto de luz ela recebe?";
  }

  const wanted = /pequen|estante|pendente|pouco espaco/.test(query)
    ? "Monstera Adansonii"
    : /facil|iniciante|comecando|simples de cuidar/.test(query)
    ? "Monstera Deliciosa"
    : /grande|imponente|sala|destaque/.test(query)
    ? "Philodendron Xanadu"
    : "Jiboia Variegata";
  const plant = PLANTS.find((item) => item.name === wanted) || PLANTS[0];
  return `${plant.name} pode combinar com o que você descreveu. Ela prefere ${plant.light.toLocaleLowerCase("pt-BR")} e pede: ${plant.care.toLocaleLowerCase("pt-BR")} Para eu afinar a sugestão, me conta se o espaço recebe sol direto ou só claridade?`;
};

export const PlantAssistant = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef(null);
  const session = useRef(getSession());

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const send = async (text) => {
    const msg = (text ?? input).trim();
    if (!msg || busy) return;
    setInput("");
    setBusy(true);
    setMessages((m) => [...m, { role: "user", content: msg }, { role: "assistant", content: "" }]);
    const replyLocally = () => {
      const answer = localRecommendation(msg);
      setMessages((m) => {
        const copy = [...m];
        copy[copy.length - 1] = { role: "assistant", content: answer };
        return copy;
      });
    };
    try {
      if (!BACKEND) {
        replyLocally();
        return;
      }
      const res = await fetch(`${BACKEND}/api/assistant/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session_id: session.current, message: msg }),
      });
      if (!res.ok || !res.body) throw new Error();
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let answerText = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const parts = buffer.split("\n\n");
        buffer = parts.pop();
        for (const part of parts) {
          const line = part.trim();
          if (!line.startsWith("data:")) continue;
          const payload = JSON.parse(line.slice(5).trim());
          if (payload.delta) {
            answerText += payload.delta;
            setMessages((m) => {
              const copy = [...m];
              copy[copy.length - 1] = { role: "assistant", content: copy[copy.length - 1].content + payload.delta };
              return copy;
            });
          } else if (payload.error) {
            throw new Error(payload.error);
          }
        }
      }
      if (!answerText.trim()) replyLocally();
    } catch {
      replyLocally();
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="assistente" data-testid="assistant-section" className="py-24 sm:py-32 relative">
      <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
        <Reveal className="text-center mb-10">
          <Eyebrow>Assistente de plantas</Eyebrow>
          <h2 className="font-display text-forest text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[0.98] mt-5">
            Não sabe qual <em className="italic text-vivo font-light">muda</em> escolher?
          </h2>
          <p className="mt-4 text-forest/70 text-base max-w-xl mx-auto">
            Conte como é a luz e o espaço do seu cantinho que a gente recomenda a planta ideal do ateliê.
          </p>
        </Reveal>

        <Reveal className="rounded-[28px] border border-tan/50 bg-white/95 backdrop-blur-md shadow-[0_30px_70px_-40px_rgba(107,68,35,0.5)] overflow-hidden">
          <div ref={scrollRef} data-testid="assistant-messages" className="h-[360px] overflow-y-auto p-5 sm:p-7 space-y-4">
            {messages.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center text-forest/60 gap-3">
                <span className="grid place-items-center w-14 h-14 rounded-full bg-mint text-forest"><Leaf className="w-7 h-7" /></span>
                <p className="max-w-sm text-sm">Ex: “Tenho uma estante com luz indireta num quarto pequeno, quero algo fácil.”</p>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} data-testid={`assistant-msg-${m.role}`} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${m.role === "user" ? "bg-forest text-white rounded-br-sm" : "bg-sand text-forest rounded-bl-sm"}`}>
                  {m.content || (busy && i === messages.length - 1 ? <Loader2 className="w-4 h-4 animate-spin" /> : "")}
                </div>
              </div>
            ))}
          </div>

          {messages.length === 0 && (
            <div className="px-5 sm:px-7 pb-3 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button key={s} data-testid={`assistant-suggestion-${s.slice(0, 8)}`} onClick={() => send(s)}
                  className="rounded-full border border-tan/60 bg-sand/50 text-brown text-xs font-semibold px-3.5 py-2 hover:bg-sand transition-colors">
                  {s}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex items-center gap-2 border-t border-tan/40 p-3 sm:p-4">
            <input data-testid="assistant-input" value={input} onChange={(e) => setInput(e.target.value)} disabled={busy}
              placeholder="Descreva a luz e o espaço do seu cantinho..."
              className="flex-1 h-12 rounded-full bg-sand/50 border border-tan/50 px-5 text-sm text-forest placeholder:text-forest/40 focus:outline-none focus:border-vivo transition-colors" />
            <button data-testid="assistant-send-btn" type="submit" disabled={busy || !input.trim()}
              className="shrink-0 grid place-items-center w-12 h-12 rounded-full bg-vivo text-white hover:bg-forest transition-colors disabled:opacity-50">
              {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </button>
          </form>
        </Reveal>
        <p className="mt-4 text-center text-xs text-forest/45 flex items-center justify-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" /> Sugestões automáticas · valores e reservas sempre pelo WhatsApp
        </p>
      </div>
    </section>
  );
};
