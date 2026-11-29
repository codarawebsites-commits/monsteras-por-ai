import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal, Eyebrow } from "./Reveal";
import { WhatsIcon } from "./Icons";
import { IMG, waLink } from "../data/plants";

export const Spotlight = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  return (
    <section ref={ref} data-testid="spotlight-section" className="relative overflow-hidden bg-forest min-h-[80vh] flex items-center">
      <motion.img style={{ y, scale: 1.25 }} src={IMG.dark} alt="Folhagens tropicais" className="absolute inset-0 w-full h-full object-cover opacity-70" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(6,78,59,0.2),rgba(6,78,59,0.92)_70%)]" />
      <div className="relative mx-auto max-w-[1400px] w-full px-5 sm:px-8 py-24">
        <Reveal className="max-w-2xl">
          <Eyebrow light>Coleção rara</Eyebrow>
          <h2 className="font-display text-white text-5xl sm:text-6xl lg:text-8xl tracking-tight leading-[0.92] mt-6">
            Procurando uma <em className="italic text-lime font-light">raridade</em>?
          </h2>
          <p className="mt-6 text-white/85 text-base sm:text-lg max-w-lg">
            Thai Constellation, Crystallinum, Melanochrysum… Conte qual planta você sonha ter e a gente procura a muda certa para você.
          </p>
          <a data-testid="spotlight-whatsapp-btn" href={waLink("uma planta rara (me ajudem a encontrar)")} target="_blank" rel="noreferrer"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-lime text-forest h-14 px-7 font-semibold hover:bg-white transition-colors duration-300">
            <WhatsIcon /> Pedir uma raridade
          </a>
        </Reveal>
      </div>
    </section>
  );
};
