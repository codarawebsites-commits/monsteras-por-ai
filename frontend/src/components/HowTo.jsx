import { Reveal, Eyebrow } from "./Reveal";

const steps = [
  ["01", "Escolha a muda", "Navegue pelo catálogo e toque em “Quero essa!” na planta que você quer."],
  ["02", "Fale no WhatsApp", "A mensagem já vai pronta. Confirmamos disponibilidade, tamanho e valor."],
  ["03", "Receba e cuide", "Fazemos entrega local em Goiatuba. Para outros endereços e cidades, consulte disponibilidade e frete pelo WhatsApp."],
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
