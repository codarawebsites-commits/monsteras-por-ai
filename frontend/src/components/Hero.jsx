import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { WhatsIcon, InstaIcon, FacebookIcon } from "./Icons";
import { LeafMark } from "./Logo";
import { IMG, STORE, waLink } from "../data/plants";
import { onImgError } from "../lib/api";

const ease = [0.22, 1, 0.36, 1];
const lines = [
  [<>Folhas que</>, ""],
  [<>mudam a sua</>, "pl-[8vw]"],
  [<em className="italic text-vivo font-light">casa inteira.</em>, ""],
];

const Line = ({ children, i, className }) => (
  <span className={`block overflow-hidden pb-[0.08em] ${className}`}>
    <motion.span className="block" initial={{ y: "110%", rotate: 3 }} animate={{ y: "0%", rotate: 0 }}
      transition={{ duration: 1.2, delay: 0.35 + i * 0.14, ease }}>
      {children}
    </motion.span>
  </span>
);

const Badge = () => (
  <div className="absolute -left-10 bottom-10 w-32 h-32 sm:w-36 sm:h-36 z-20">
    <svg viewBox="0 0 100 100" className="w-full h-full animate-spin-slow">
      <defs><path id="circ" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" /></defs>
      <circle cx="50" cy="50" r="49" fill="#d8c59a" />
      <text fontSize="9.2" letterSpacing="2.4" fill="#4a2f1a" fontFamily="Bricolage Grotesque" fontWeight="700">
        <textPath href="#circ">FRETE GRÁTIS EM GOIATUBA • PIX •</textPath>
      </text>
    </svg>
    <div className="absolute inset-0 grid place-items-center"><LeafMark className="w-10 h-10" leaf="#203c32" cut="#d8c59a" /></div>
  </div>
);

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 18 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section id="topo" ref={ref} data-testid="hero-section" className="relative min-h-[100svh] overflow-hidden pt-28 sm:pt-32">
      <div className="absolute inset-0 grain pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-[42rem] h-[42rem] rounded-full bg-mint blur-3xl opacity-70" />
      <div className="absolute top-1/2 -left-48 w-[30rem] h-[30rem] rounded-full bg-sand blur-3xl opacity-70" />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-6 items-center">
        <motion.div style={{ y: textY }} className="lg:col-span-7 relative z-10">
          <motion.p initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.8, ease }}
            className="font-mono text-xs uppercase tracking-[0.3em] text-brown flex items-center gap-3 mb-6">
            <span className="w-10 h-px bg-tan" /> Curadoria de folhagens · {STORE.city}
          </motion.p>
          <h1 data-testid="hero-title" className="font-display text-forest text-[13vw] sm:text-7xl lg:text-[7.4rem] leading-[0.9] tracking-[-0.035em]">
            {lines.map(([c, cls], i) => <Line key={i} i={i} className={cls}>{c}</Line>)}
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95, duration: 0.9, ease }}
            className="mt-8 max-w-md text-base sm:text-lg text-forest/75 leading-relaxed">
            Plantas da nossa coleção, com orientação para você escolher as espécies certas para o seu espaço. Frete grátis em Goiatuba e retirada grátis. Para cidades vizinhas, o frete é calculado no carrinho pelo CEP.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.9, ease }}
            className="mt-10 flex flex-wrap gap-3">
            <a data-testid="hero-whatsapp-btn" href={waLink()} target="_blank" rel="noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-vivo text-white h-14 pl-5 pr-7 font-semibold shadow-[0_18px_40px_-14px_rgba(32,60,50,0.38)] hover:bg-forest transition-colors duration-300">
              <span className="grid place-items-center w-9 h-9 rounded-full bg-white/15 transition-transform duration-500 group-hover:rotate-[360deg]"><WhatsIcon /></span>
              Encomendar mudas
            </a>
            <a data-testid="hero-instagram-btn" href={STORE.instagramUrl} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-forest/20 text-forest h-14 px-6 font-semibold hover:bg-forest hover:text-white transition-colors duration-300">
              <InstaIcon /> {STORE.instagram}
            </a>
            <a data-testid="hero-facebook-btn" href={STORE.facebookUrl} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-sand border border-tan/60 text-brown h-14 px-6 font-semibold hover:bg-brown hover:text-white transition-colors duration-300">
              <FacebookIcon /> Grupo no Facebook
            </a>
          </motion.div>
        </motion.div>

        <div className="lg:col-span-5 relative [perspective:1200px]" onMouseMove={onMove} onMouseLeave={() => { mx.set(0); my.set(0); }}>
          {/* Avatar da Monsteras por aí em movimento */}
          <div data-testid="hero-avatar-video" className="absolute -top-4 left-2 sm:-left-4 z-20 w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-white shadow-[0_20px_40px_-16px_rgba(32,60,50,0.5)]">
            <video src={`${process.env.PUBLIC_URL}/avatar-hero.mp4`} autoPlay loop muted playsInline className="w-full h-full object-cover [object-position:50%_25%]" aria-label="Avatar da Monsteras por aí acenando" />
          </div>
          <motion.div initial={{ clipPath: "inset(100% 0% 0% 0% round 24px 24px 24px 24px)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 24px 24px 24px 24px)" }}
            transition={{ duration: 1.5, delay: 0.5, ease }} style={{ rotateX: rx, rotateY: ry }}
            className="relative mx-auto w-[82%] sm:w-[70%] lg:w-full aspect-[3/4] overflow-hidden rounded-[24px] bg-forest shadow-[0_40px_80px_-30px_rgba(32,60,50,0.48)]">
            <motion.img style={{ y: imgY, scale: 1.18 }} src={IMG.canopy} alt="Philodendron Gergaji Gold da coleção" onError={onImgError} className="w-full h-full object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#203c32]/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 right-6 left-6 top-6 flex flex-col items-end justify-between text-white">
              <span className="font-mono text-[11px] tracking-widest uppercase opacity-90 self-start">N° 001</span>
              <span className="font-display italic text-2xl text-right">Philodendron<br />Gergaji Gold</span>
            </div>
            <span className="absolute bottom-1 right-2 z-10 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white/90">Imagem ilustrativa</span>
          </motion.div>
          <Badge />
        </div>
      </div>
      <button data-testid="hero-scroll-btn" onClick={() => window.__lenis?.scrollTo("#banners", { offset: -70 })}
        className="relative mx-auto max-w-[1400px] px-5 sm:px-8 mt-12 pb-10 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-forest/70 hover:text-vivo transition-colors">
        <ArrowDownRight className="w-4 h-4 animate-bounce" /> Role para explorar
      </button>
    </section>
  );
};
