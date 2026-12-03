import { LeafMark } from "./Logo";
import { MARQUEE } from "../data/plants";

const Row = () => (
  <div className="flex shrink-0 items-center gap-10 pr-10">
    {MARQUEE.map((n) => (
      <span key={n} className="flex items-center gap-10">
        <span className="font-display italic text-4xl sm:text-6xl text-white whitespace-nowrap">{n}</span>
        <LeafMark className="w-8 h-8 sm:w-10 sm:h-10" leaf="#d8c59a" cut="#203c32" />
      </span>
    ))}
  </div>
);

export const Marquee = () => (
  <section data-testid="marquee-section" className="bg-forest py-8 sm:py-10 overflow-hidden -rotate-1 scale-[1.02] origin-center relative z-10">
    <div className="flex w-max animate-marquee">
      <Row /><Row />
    </div>
  </section>
);
