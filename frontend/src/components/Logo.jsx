export const LeafMark = ({ className = "w-9 h-9", leaf = "#16a34a", cut = "#f5f2e9" }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <path d="M32 4C15 6 6 20 7 35c1 14 12 23 25 23s24-9 25-23C58 20 49 6 32 4Z" fill={leaf} />
    <g stroke={cut} strokeWidth="3.4" strokeLinecap="round" fill="none">
      <path d="M32 58V12" />
      <path d="M9 24l14 6M7 36l15 0M11 48l14-5M55 24l-14 6M57 36l-15 0M53 48l-14-5" />
    </g>
    <circle cx="20" cy="18" r="2.6" fill={cut} />
    <circle cx="44" cy="18" r="2.6" fill={cut} />
  </svg>
);

export const Logo = ({ light = false }) => (
  <a href="#topo" data-testid="nav-logo-link" className="flex items-center gap-2.5 group">
    {light ? (
      <>
        <span className="transition-transform duration-700 group-hover:rotate-[18deg]">
          <LeafMark leaf="#d8c59a" cut="#203c32" />
        </span>
        <span className="font-display text-xl leading-none tracking-tight text-white">
          Monsteras <em className="text-vivo not-italic font-light italic">por aí</em>
        </span>
      </>
    ) : (
      <img src={`${process.env.PUBLIC_URL}/logo-monsteras.webp`} alt="Monsteras por aí — atelier de plantas"
        className="h-11 w-auto transition-transform duration-700 group-hover:scale-[1.02]" />
    )}
  </a>
);
