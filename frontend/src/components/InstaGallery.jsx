import { useEffect, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { InstaIcon } from "./Icons";
import { STORE } from "../data/plants";
import { api, onImgError } from "../lib/api";

export const InstaGallery = () => {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    api.get("/instagram/media").then((r) => setPosts(Array.isArray(r.data?.data) ? r.data.data : [])).catch(() => setPosts([]));
  }, []);
  const shown = posts.filter((p) => p?.media_url || p?.thumbnail_url).slice(0, 8);
  if (!shown.length) return null;

  return (
    <section id="instagram" data-testid="instagram-section" className="py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <Eyebrow>Novidades no Instagram</Eyebrow>
            <h2 className="font-display text-forest text-5xl sm:text-6xl tracking-tight leading-[0.95] mt-5">
              Direto do <em className="italic text-vivo font-light">{STORE.instagram}</em>
            </h2>
          </div>
          <a data-testid="instagram-follow-btn" href={STORE.instagramUrl} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-forest text-white font-semibold hover:bg-vivo transition-colors duration-300 self-start md:self-auto">
            <InstaIcon /> Seguir
          </a>
        </Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {shown.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 0.06}>
              <a data-testid={`instagram-post-${i}`} href={p.permalink} target="_blank" rel="noreferrer"
                className="group relative block aspect-square overflow-hidden rounded-[22px] bg-mint">
                <img src={p.media_type === "VIDEO" ? p.thumbnail_url : p.media_url} alt="Foto de planta da Monsteras por aí" onError={onImgError}
                  loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                {p.media_type === "VIDEO" && <Play className="absolute top-3 right-3 w-5 h-5 text-white drop-shadow" />}
                <div className="absolute inset-0 bg-[#203c32]/0 group-hover:bg-[#203c32]/30 transition-colors duration-500 flex items-end p-4">
                  <ArrowUpRight className="absolute top-3 left-3 w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <span className="absolute bottom-2 right-2 z-10 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white/90">Imagem ilustrativa</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
