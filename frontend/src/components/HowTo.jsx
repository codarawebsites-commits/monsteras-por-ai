import { Reveal, Eyebrow } from "./Reveal";

const steps = [
  ["01", "Escolha a muda e o tamanho", "Navegue pelo catálogo, escolha o tamanho P, M, G ou GG e toque em “Adicionar ao carrinho”."],
  ["02", "Finalize no WhatsApp", "No carrinho, informe seu CEP para calcular o frete e escolha um dos nossos WhatsApps. O pedido já vai pronto."],
  ["03", "Pague com Pix", "A gente te envia a chave Pix no chat. É só pagar e enviar o comprovante. Retirada e entrega em Goiatuba são grátis."],
];

export const HowTo = () => (
  <section id="como-encomendar" data-testid="howto-section" className="bg-sand/85 backdrop-blur-[2px] py-24 sm:py-32">
    <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
      <Reveal>
        <Eyebrow>Como encomendar</Eyebrow>
        <h2 className="font-display text-forest text-5xl sm:text-6xl tracking-tight leading-[0.95] mt-5 max-w-3xl">
          Três passos entre você e uma casa <em className="italic text-vivo font-light">mais verde</em>.
        </h2>
      </Reveal>
      <div className="mt-16 grid md:grid-cols-3 gap-4">
        {steps.map(([n, t, d], i) => (
          <Reveal key={n} delay={i * 0.12}>
            <div data-testid={`howto-step-${n}`} className="group h-full rounded-[28px] bg-white/90 p-8 border border-tan/40 hover:-translate-y-2 transition-transform duration-500">
              <span className="font-display italic text-7xl text-brown group-hover:text-vivo transition-colors duration-500">{n}</span>
              <h3 className="font-display text-forest text-3xl mt-8">{t}</h3>
              <p className="text-forest/70 mt-3 leading-relaxed">{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
