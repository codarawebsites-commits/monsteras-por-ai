import axios from "axios";

export const BACKEND = process.env.REACT_APP_BACKEND_URL || "";
export const api = axios.create({ baseURL: `${BACKEND}/api` });

api.interceptors.request.use((cfg) => {
  const t = localStorage.getItem("mpa_token");
  // Não sobrescreve um Authorization já definido (o painel do dono usa o
  // próprio header com o token simples do admin).
  if (t && !cfg.headers.Authorization) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});

export const imgSrc = (img) => {
  if (!img) return "";
  // Foto enviada no modo demonstração: data URL gerada no navegador.
  if (img.startsWith("data:")) return img;
  if (typeof img === "string") {
    // Qualquer caminho que contenha images/plants/<arquivo> vira o arquivo
    // local — vale para URLs da API, caminhos de prévia e do backend.
    const idx = img.indexOf("images/plants/");
    if (idx >= 0) {
      const file = img.slice(idx + "images/plants/".length).split(/[?#]/)[0];
      if (file) return `${process.env.PUBLIC_URL || ""}/images/plants/${file}`;
    }
  }
  if (img.startsWith("http")) return img;
  if (img.startsWith("/images/")) return `${process.env.PUBLIC_URL || ""}${img}`;
  return `${BACKEND}${img}`;
};

// Foto de reserva quando a foto da planta falha: nunca exibe ícone quebrado.
export const FALLBACK_IMG = "/images/plants/monstera-deliciosa.webp";

// onError para todo <img> de planta: tenta a versão relativa do mesmo caminho
// (prévia servida fora da raiz), depois o placeholder local; se tudo falhar,
// esconde a imagem em vez de mostrar o ícone de imagem quebrada e o alt gigante.
export const onImgError = (e) => {
  const el = e.currentTarget;
  if (!el.dataset.cands) {
    const src = el.getAttribute("src") || "";
    const cands = [];
    if (src.startsWith("/images/")) cands.push(src.slice(1));
    cands.push(FALLBACK_IMG);
    if (FALLBACK_IMG.startsWith("/")) cands.push(FALLBACK_IMG.slice(1));
    el.dataset.cands = JSON.stringify(cands);
    el.dataset.ci = "0";
  }
  const cands = JSON.parse(el.dataset.cands);
  const ci = Number(el.dataset.ci || 0);
  if (ci < cands.length) {
    el.src = cands[ci];
    el.dataset.ci = String(ci + 1);
    return;
  }
  el.onerror = null;
  el.style.visibility = "hidden";
};

export const errMsg = (e) => {
  const d = e?.response?.data?.detail;
  if (typeof d === "string") return d;
  if (Array.isArray(d)) return d.map((x) => x?.msg).filter(Boolean).join(" ");
  return "Algo deu errado. Tente novamente.";
};
