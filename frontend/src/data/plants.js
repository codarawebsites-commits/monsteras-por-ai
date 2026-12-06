const u = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=75&fm=webp`;
const plantPhoto = (filename) => `/images/plants/${filename}.webp`;

export const STORE = {
  name: "Monsteras por aí",
  whatsapp: "5564992998746",
  whatsappDisplay: "(64) 99299-8746",
  whatsapp2: "5511970747615",
  whatsapp2Display: "(11) 97074-7615",
  instagram: "@monsterasporai",
  instagramUrl: "https://instagram.com/monsterasporai",
  facebookUrl: "https://www.facebook.com/share/g/1QB7GW1DUG/?mibextid=wwXIfr",
  pickup: "Retirada em Goiatuba grátis. Entrega local em Goiatuba também grátis.",
  delivery: "Frete grátis em Goiatuba. Para cidades vizinhas, o frete é calculado no carrinho pelo CEP.",
  city: "Goiatuba · Goiás",
};

export const waLink = (plant, sold = false, rare = false) => {
  const msg = plant && sold
    ? `Olá, Monsteras por aí! Vi que a muda de ${plant} está esgotada. Podem me avisar quando chegar?`
    : plant
    ? `Olá, Monsteras por aí! Tenho interesse em ${plant}. Pode me informar disponibilidade, tamanho, valor e entrega?`
    : rare
    ? "Olá, Monsteras por aí! Quero conhecer as plantas raras disponíveis."
    : "Olá, Monsteras por aí! Quero conhecer as mudas disponíveis e consultar a entrega para minha região.";
  return `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg)}`;
};

export const waOrderLink = (number, message) => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

export const IMG = {
  heroLeaf: plantPhoto("monstera-thai-constellation"),
  canopy: plantPhoto("philodendron-gergaji-gold"),
  dark: plantPhoto("philodendron-black-princess"),
  jungle: plantPhoto("philodendron-melanochrysum"),
  philo: plantPhoto("philodendron-melanochrysum"),
  variegada: plantPhoto("epipremnum-pinnatum-variegata"),
};

export const CATEGORIES = [
  { id: "monsteras", label: "Monsteras", blurb: "De folhas recortadas a padrões variegados: conheça as Monsteras da coleção." },
  { id: "anthurios", label: "Antúrios", blurb: "Folhagens tropicais com formas marcantes e presença escultural." },
  { id: "philodendros", label: "Philodendros", blurb: "Uma seleção de folhas expressivas, do verde intenso ao dourado." },
  { id: "alocasias", label: "Alocasias & Colocasias", blurb: "Orelhas-de-elefante e folhas esculturais." },
  { id: "begonias", label: "Begônias", blurb: "Folhas decorativas com padrões marcantes." },
  { id: "outras", label: "Outras folhagens", blurb: "Jiboias, singônios, caládios e outras espécies para trazer mais verde para casa." },
  { id: "variegadas", label: "Variegadas", blurb: "Folhas com desenhos e variações naturais de cor. Consulte disponibilidade pelo WhatsApp." },
];

// Filtro por uso/luz (grupos do catálogo): jardinagem, interiores, sombra, pendentes.
export const USES = [
  { id: "jardinagem", label: "Jardinagem", blurb: "Sol pleno e sol da manhã: para canteiros, jardins e áreas externas." },
  { id: "interiores", label: "Interiores", blurb: "Meia-sombra e luz indireta: para dentro de casa e apartamentos." },
  { id: "sombra", label: "Sombra", blurb: "Pouca luz: para cantos sombreados e banheiros iluminados." },
  { id: "pendentes", label: "Pendentes", blurb: "Trepadeiras e pendentes: para vasos suspensos, cuias e tutores." },
];

export const USE_BY_ID = {
  jardinagem: ["al-macrorrhiza", "al-macrorrhiza-var", "co-esculenta", "co-black-magic", "co-mojito", "co-pinkchina", "co-illustris", "al-shangrila", "cal-red", "cal-white", "cal-pink", "cal-carolyn", "cal-sheer-magic"],
  interiores: ["m-deliciosa", "m-thai", "m-vaso", "m-albo", "m-adansonii-var", "a-clarinervium", "a-crystallinum", "a-andraeanum", "a-pentaphyllum", "p-gloriosum", "p-bipinnatifidum", "p-xanadu", "p-erubescens", "p-gergaji-gold", "p-warscewiczii-aurea", "p-houtianum", "p-roxo-congo", "p-green-congo", "p-imperial-green", "p-mamei", "p-black-princess", "p-billietiae", "p-narrow", "p-anittae", "p-cara-de-cavalo", "p-sp", "p-pinkprincess", "o-alocasia-polly", "o-alocasia", "al-frydek-var", "al-zebrina", "b-maculata", "b-maculata-vaso", "o-mix", "o-comigo-ninguem-pode"],
  sombra: ["o-calathea", "agl-red", "agl-silver"],
  pendentes: ["m-adansonii", "a-ellipticum", "o-jiboia", "o-jiboia-marble", "o-jiboia-neon", "o-jiboia-neon-gold", "o-epipremnum-pinnatum", "o-epipremnum-verde", "o-singonio-variegata", "o-samambaia", "o-samambaia-azul", "o-samambaia-metro"],
};

const USE_LOOKUP = Object.fromEntries(
  Object.entries(USE_BY_ID).flatMap(([use, ids]) => ids.map((id) => [id, use]))
);
export const getUse = (id) => USE_LOOKUP[id] || "interiores";

// Preços das plantas que só existem no banco (não estão no PLANTS abaixo).
// Espelho dos seeds do backend — serve de segurança caso o banco ainda não tenha
// sido atualizado com o sync_plants.py após o deploy.
export const DB_ONLY_PRICES = {
  "al-macrorrhiza": { prices: { P: 49.9, M: 99.7, G: 199.56, GG: 499.9 } },
  "co-esculenta": { prices: { P: 49.7, M: 99.56, G: 149.9 } },
  "co-black-magic": { prices: { P: 59.9, M: 99.99, G: 199.7 } },
  "m-albo": { prices: { P: 349.7, M: 749.56, G: 1149.9, GG: 1599.99 } },
  "a-ellipticum": { prices: { G: 269.9 } },
  "p-erubescens": { prices: { P: 49.9 } },
  "al-zebrina": { prices: { P: 249.9 } },
  "al-shangrila": { prices: { P: 49.99, M: 99.7, G: 149.56 } },
  "co-mojito": { prices: { P: 99.79, M: 199.9, G: 399.56 } },
  "co-pinkchina": { prices: { P: 99.9, M: 199.49, G: 299.7 } },
  "p-pinkprincess": { prices: { G: 137.5 } },
  "m-adansonii-var": { prices: { M: 1499.7 } },
  "al-frydek-var": { prices: { P: 499.7 } },
  "cal-red": { prices: { P: 56.9, M: 64.7, G: 104.56 } },
  "cal-white": { prices: { P: 61.9, M: 69.7, G: 99.49 } },
  "cal-pink": { prices: { P: 59.7, M: 99.9, G: 139.56 } },
  "cal-carolyn": { prices: { P: 49.9, M: 99.79, G: 149.99 } },
  "agl-red": { prices: { P: 49.7, M: 99.9, G: 149.56 } },
  "agl-silver": { prices: { P: 49.9, M: 99.7, G: 149.99 } },
  "o-jiboia": {
    prices: { P: 49.7, M: 99.9, Tutor: 249.9 },
    note: "Com bastante luz indireta, esta jiboia fica marmorizada, como a Marble Queen. Se preferir, compre direto a variegata.",
  },
  "o-jiboia-marble": {
    prices: { P: 49.9, M: 99.56, Cuia: 54.7, "Tutor G": 299.9 },
    note: "Para manter o branco, dê bastante luz indireta — com pouca luz ela volta a ficar mais verde. A Jiboia verde também fica marmorizada conforme o sol.",
    potGuide: true,
  },
  "o-jiboia-neon": { prices: { P: 49.56, M: 99.9, Cuia: 54.9, "Tutor G": 299.7 }, potGuide: true },
  "o-samambaia": { prices: { Cuia: 74.9 }, potGuide: true },
  "o-samambaia-azul": { prices: { Cuia: 149.7 }, potGuide: true },
  "o-samambaia-metro": { prices: { Cuia: 499.56 }, potGuide: true },
  "co-illustris": { prices: { P: 49.56, M: 99.9, G: 149.7 } },
  "p-billietiae": { prices: { G: 249.7 } },
  "p-narrow": { prices: { G: 94.9 } },
};

// Fotos locais (54 WebP em public/images/plants/). A foto LOCAL sempre vence
// qualquer URL da API: o site não depende mais do CDN externo para as fotos.
// 28 arquivos vieram do CDN Emergent e têm nome de hash — a lista abaixo é
// a dos hashes que existem como arquivo local.
const LOCAL_HASH_STEMS = new Set([
  "0794ae4c9d2d7f738f7d158a7c8f70db2bd3a08989fe646fa130d4fbd1cbc1fc",
  "0b0cbad7ef2716c9ca68c3c54b59afa878642554706a67d1d872fc6b3e7b58c7",
  "0efa32f02249658e53ece5f17d7f4a5c1ccba81be49caff5e606a82cd6b946e7",
  "174561a6be986018735f38c2d23c43b9f4744922f4c84f96dcc83fa70225cd0d",
  "22a71c0b455c29f7016fcf07d46999b8fd1d5c8d83de8eef861c10b2a850ca43",
  "24214648ef8aa2177c5fd67dbc6397d550e473db213d74dbc7bc8912e2fe575f",
  "2778c3667777bac49245f8c5cc0c77852507d018be6d6ed7bba1872f2c51fc37",
  "3380b8fee7ef5f08ca985749569a79b0f1f5191f2c1b9278a0c30cce203d9d32",
  "3d962c5269014262861256f26a1efd608f8de7132a453732c8dea189367bdcf2",
  "3edb7208457cbc67b0ed44e945501ccb09d455840cd6dd42f8a9edbee21e3f5b",
  "504d5bb655366531b763e13e90ef6d158a9654fd657148305c1d34920376b130",
  "5ae73bd6830b5679ef0fcd41d0a96ce7281568242107dbdaf5ec8761a8e9bc02",
  "6f38759bb39858c3a422c99fd2cc99a3ea22a845e7b58bd54197bf9963afcc74",
  "758a23b3b66ecef0ca3dd8aef153f25fb9c17c8f277bfac73aa0760a5f12f56f",
  "8f99690922f3205ff45cb180c10c75842cd45d10bf75ae36f2fe7b80d7d4f44f",
  "91cdae8a264ca3f053dc941f2a297a9e14881b1acbf31e0251ee5a826878a2f3",
  "a0640693b934bbd7db3b6b0add662696b80014da194dbd55d00b671a42f609b8",
  "a511dc39915e5086edf4e90c54757d9e042e2bedcbddcf2e3c5382edaf7b469b",
  "b282e9cc32e9d0ed769eb43dda79219749034c076a1e83c7883c83ed6ee155e0",
  "bed02ba0af484e5341fda898d0c0e1528c4e0d27aa624f97fba22667ac484da2",
  "c00e6da67487815ec789ac1061fb66808f7122f4c296cecc4cb7e2af780eedec",
  "c158fc922ed7679b6aa3b1243522f4e7541e6774f96cb072ae5d95309d341a70",
  "c16346395fc6636633e241eff4da8506ea001a64e94eacab6c3bfceb4ae1e413",
  "cb5a4eb6c0c8637b82ca2d3686f142a083ead5174dddabc056e99ff551812c27",
  "cf42775838c95ab07b17f6600b739993b8ee76a7397c157d46779599ff97d23d",
  "ece9aefde5d4496c5e7d982066f135dd61d92229d70fae4a0f94ab8bf314420b",
  "fa0fe506717d64597fb857b31a22ec720ae6289be2cb70f8ca37698ccb8feff3",
  "feb138c04262cd0b89714ad89f6e3f83b2a469fac5f1cd89e05f68af5160fd8f",
]);

// Resolve a foto local correspondente a qualquer URL de imagem:
// - URL do CDN Emergent (…/images/<hash64>.jpeg) → /images/plants/<hash64>.webp
// - qualquer caminho que já contenha images/plants/<arquivo> → o arquivo local
// Retorna null quando não há arquivo local (aí vale a URL original + fallback).
export const localImgFor = (img) => {
  if (!img || typeof img !== "string") return null;
  const idx = img.indexOf("images/plants/");
  if (idx >= 0) {
    const file = img.slice(idx + "images/plants/".length).split(/[?#]/)[0];
    if (file) return `/images/plants/${file}`;
  }
  const m = img.match(/\/([0-9a-f]{64})\.(?:jpe?g|png|webp)(?:[?#]|$)/i);
  if (m && LOCAL_HASH_STEMS.has(m[1])) return `/images/plants/${m[1]}.webp`;
  return null;
};

// Plantas do frontend que usam Unsplash mas já têm arquivo local.
export const LOCAL_IMG_BY_ID = {
  "m-deliciosa": plantPhoto("monstera-deliciosa"),
  "p-bipinnatifidum": plantPhoto("philodendron-bipinnatifidum"),
  "al-macrorrhiza-var": plantPhoto("alocasia-macrorrhiza-variegata"),
  "p-gloriosum": "/images/plants/a511dc39915e5086edf4e90c54757d9e042e2bedcbddcf2e3c5382edaf7b469b.webp",
  "b-maculata-vaso": "/images/plants/ece9aefde5d4496c5e7d982066f135dd61d92229d70fae4a0f94ab8bf314420b.webp",
};

// Gênero de cada planta (para os banners de coleção). Derivado do nome;
// alguns nomes comuns (Black Princess, Roxo Congo...) precisam do mapa por id.
const GENUS_BY_ID = {
  "p-black-princess": "philodendron",
  "p-roxo-congo": "philodendron",
  "p-green-congo": "philodendron",
  "p-imperial-green": "philodendron",
};
const GENUS_BY_FIRST_WORD = {
  monstera: "monstera", anthurium: "anthurium", philodendron: "philodendron",
  alocasia: "alocasia", colocasia: "colocasia", caladium: "caladium",
  "begônia": "begonia", aglaonema: "aglaonema", epipremnum: "epipremnum",
  syngonium: "syngonium", calathea: "calathea", samambaia: "samambaia",
  jiboia: "jiboia", ficus: "ficus",
};
// Gênero escolhido no painel (p.genus) vale primeiro; sem ele, deriva do
// nome como antes. Gênero novo (sem banner) continua valendo para o filtro.
export const genusOf = (p) =>
  p.genus || GENUS_BY_ID[p.id] || GENUS_BY_FIRST_WORD[(p.name || "").split(" ")[0].toLowerCase()] || null;

// Gêneros com banner na seção Coleções (ordem: os que o Víctor priorizou primeiro).
// photo: foto representativa do gênero (arquivo local quando existe).
export const GENERA = [
  { id: "philodendron", label: "Philodendrons", photo: plantPhoto("philodendron-gergaji-gold") },
  { id: "anthurium", label: "Anthuriums", photo: plantPhoto("anthurium-pentaphyllum") },
  { id: "aglaonema", label: "Aglaonemas", photo: "/images/plants/3edb7208457cbc67b0ed44e945501ccb09d455840cd6dd42f8a9edbee21e3f5b.webp" },
  { id: "caladium", label: "Caladiums", photo: plantPhoto("caladium-sheer-magic") },
  { id: "monstera", label: "Monsteras", photo: plantPhoto("monstera-thai-constellation") },
  { id: "alocasia", label: "Alocasias", photo: plantPhoto("alocasia-macrorrhiza-variegata") },
  { id: "colocasia", label: "Colocasias", photo: "/images/plants/b282e9cc32e9d0ed769eb43dda79219749034c076a1e83c7883c83ed6ee155e0.webp" },
  { id: "begonia", label: "Begônias", photo: "/images/plants/ece9aefde5d4496c5e7d982066f135dd61d92229d70fae4a0f94ab8bf314420b.webp" },
  { id: "epipremnum", label: "Epipremnums", photo: plantPhoto("epipremnum-pinnatum-verde") },
  { id: "syngonium", label: "Syngoniums", photo: plantPhoto("singonio-variegata") },
  { id: "jiboia", label: "Jiboias", photo: plantPhoto("jiboia-neon-gold") },
  { id: "samambaia", label: "Samambaias", photo: "/images/plants/91cdae8a264ca3f053dc941f2a297a9e14881b1acbf31e0251ee5a826878a2f3.webp" },
  { id: "calathea", label: "Calatheas", photo: u("1644154800254-92f96a999712") },
  { id: "ficus", label: "Ficus", photo: plantPhoto("ficus-lyrata-verde") },
];

// Completa uma planta (do frontend ou do banco) com preços, observações e uso.
// O preço do banco vale quando existir; senão, usa a tabela acima como segurança.
// A foto LOCAL sempre vence: vale o arquivo local do frontend, senão o local
// correspondente à URL da API (apiImg), senão a URL original.
export const withExtras = (p, apiImg) => {
  const fb = DB_ONLY_PRICES[p.id] || {};
  return {
    ...p,
    img: LOCAL_IMG_BY_ID[p.id] || localImgFor(p.img) || localImgFor(apiImg) || p.img,
    prices: p.prices && Object.keys(p.prices).length ? p.prices : fb.prices || null,
    oldPrices: p.oldPrices || fb.oldPrices || null,
    note: p.note || fb.note || "",
    pot: p.pot || fb.pot || "",
    potGuide: p.potGuide || fb.potGuide || false,
    use: p.use || getUse(p.id),
    genus: genusOf(p),
  };
};

const basicCare = "Regue quando o topo do substrato começar a secar.";

// Guia de tamanhos (só aparece nos produtos em que o Víctor mencionou pote/cuia):
// Sugestão aprovada por ele em 2026-12-05: P = pote 9 (dado real dele), M = pote 15, G = pote 21, GG = pote 27.
export const POT_GUIDE_TEXT = "Tamanhos: P (pote 9) · M (pote 15) · G (pote 21) · GG (pote 27)";

export const PLANTS = [
  { id: "m-deliciosa", cat: "monsteras", name: "Monstera Deliciosa", tag: "Clássico", light: "Luz difusa", care: "Rega moderada", img: u("1636525653613-2a3a05c00759"), prices: { M: 199.7, G: 299.9 } },
  { id: "m-thai", cat: "monsteras", name: "Monstera Thai Constellation", tag: "Rara", light: "Luz filtrada", care: "Substrato aerado", img: plantPhoto("monstera-thai-constellation"), prices: { G: 349.7, GG: 649.56 }, oldPrices: { G: 599.9, GG: 899.9 } },
  { id: "m-vaso", cat: "monsteras", name: "Monstera Deliciosa em vaso", tag: "Pronta p/ presente", light: "Luz difusa", care: "Rega semanal", img: u("1614594975525-e45190c55d0b"), prices: { M: 99.56 } },
  { id: "a-clarinervium", cat: "anthurios", name: "Anthurium Clarinervium", tag: "Veludo", light: "Luz suave", care: "Substrato drenável", img: u("1603436326446-74e2d65f3168"), prices: { M: 104.9 } },
  { id: "a-crystallinum", cat: "anthurios", name: "Anthurium Crystallinum", tag: "Colecionável", light: "Luz filtrada", care: "Umidade alta", img: u("1744732062686-2664cf8c4a1f"), prices: { P: 97.9, M: 119.7 } },
  { id: "a-andraeanum", cat: "anthurios", name: "Anthurium Andraeanum", tag: "Florífero", light: "Luz indireta", care: "Rega moderada", img: u("1688481156464-4285423c8b39"), prices: { P: 49.9, M: 99.56 } },
  { id: "p-gloriosum", cat: "philodendros", name: "Philodendron Melanochrysum", tag: "Veludo", light: "Meia-sombra", care: "Rega moderada", img: u("1461887197298-4b315a1472f5"), prices: { P: 49.7, M: 304.56, GG: 1499.9 } },
  { id: "p-bipinnatifidum", cat: "philodendros", name: "Philodendron Bipinnatifidum", tag: "Grande porte", light: "Luz difusa", care: "Rega semanal", img: u("1551970634-747846a548cb"), prices: { P: 49.9, G: 99.7 } },
  { id: "p-xanadu", cat: "philodendros", name: "Philodendron Xanadu", tag: "Compacto", light: "Luz indireta", care: "Solo úmido", img: plantPhoto("philodendron-xanadu"), prices: { P: 49.56 } },
  { id: "b-maculata", cat: "begonias", name: "Begônia Maculata", tag: "Asa de anjo", light: "Luz filtrada", care: "Sem encharcar", img: u("1600958004829-16421f144fd0"), prices: { P: 49.9 } },
  { id: "b-maculata-vaso", cat: "begonias", name: "Begônia Maculata em vaso", tag: "Muda formada", light: "Meia-sombra", care: "Umidade média", img: u("1663647733214-3286521f6660"), prices: { P: 49.7 } },
  { id: "o-calathea", cat: "outras", name: "Calathea Zebrina", tag: "Listrada", light: "Sombra luminosa", care: "Borrifar folhas", img: u("1644154800254-92f96a999712"), prices: { P: 29.9 } },
  { id: "o-alocasia-polly", cat: "outras", name: "Alocasia Amazonica", tag: "Nervuras brancas", light: "Luz indireta", care: "Rega moderada", img: plantPhoto("alocasia-amazonica"), prices: { M: 99.7 } },
  { id: "o-alocasia", cat: "outras", name: "Alocasia Frydek", tag: "Escultural", light: "Luz filtrada", care: "Umidade alta", img: plantPhoto("alocasia-frydek"), prices: { P: 199.56 }, pot: "Pote 9", potGuide: true },
  { id: "o-mix", cat: "outras", name: "Mix de folhagens", tag: "Sob consulta", light: "Variada", care: "Orientamos você", img: u("1599396929409-04afdd5e2a21") },
  { id: "p-gergaji-gold", cat: "philodendros", name: "Philodendron Gergaji Gold", tag: "Folhas douradas", light: "Luz indireta clara", care: basicCare, img: plantPhoto("philodendron-gergaji-gold"), featured: true, prices: { G: 199.7 } },
  { id: "p-warscewiczii-aurea", cat: "philodendros", name: "Philodendron Warscewiczii 'Aurea'", popular: "Selloum Gold · Filodendro Neon Gold", tag: "Aurea", light: "Luz indireta clara", care: basicCare, img: plantPhoto("philodendron-warscewiczii-aurea"), rare: true, prices: { M: 99.9, G: 199.56 } },
  { id: "cal-sheer-magic", cat: "outras", name: "Caladium Sheer Magic", tag: "Caladium", light: "Luz filtrada", care: "Mantenha o substrato levemente úmido.", img: plantPhoto("caladium-sheer-magic"), prices: { P: 49.7, M: 99.9, G: 119.56 } },
  { id: "o-jiboia-neon-gold", cat: "outras", name: "Jiboia Neon/Gold", tag: "Folhas neon", light: "Luz indireta", care: basicCare, img: plantPhoto("jiboia-neon-gold"), prices: { P: 49.56, M: 99.9, Cuia: 54.9, "Tutor G": 299.7 } },
  { id: "m-adansonii", cat: "monsteras", name: "Monstera Adansonii", tag: "Folhas recortadas", light: "Luz indireta", care: "Regue quando o substrato começar a secar.", img: plantPhoto("monstera-adansonii"), prices: { P: 49.9, M: 99.7, Tutor: 249.56 } },
  { id: "p-houtianum", cat: "philodendros", name: "Philodendron Houtonianum", tag: "Folhagem tropical", light: "Luz indireta", care: basicCare, img: plantPhoto("philodendron-houtianum"), prices: { G: 154.9 } },
  { id: "p-roxo-congo", cat: "philodendros", name: "Roxo Congo", tag: "Folhas arroxeadas", light: "Luz indireta", care: basicCare, img: plantPhoto("roxo-congo"), prices: { M: 99.7, GG: 499.56 } },
  { id: "p-green-congo", cat: "philodendros", name: "Green Congo", tag: "Folhas verdes", light: "Luz indireta", care: basicCare, img: plantPhoto("green-congo"), prices: { P: 79.9, M: 124.7, G: 299.56 } },
  { id: "p-imperial-green", cat: "philodendros", name: "Imperial Green", tag: "Porte escultural", light: "Luz indireta", care: basicCare, img: plantPhoto("imperial-green"), prices: { M: 149.9 } },
  { id: "p-mamei", cat: "philodendros", name: "Philodendron Mamei", tag: "Folhas prateadas", light: "Luz indireta clara", care: basicCare, img: plantPhoto("philodendron-mamei"), prices: { M: 181.7 } },
  { id: "p-black-princess", cat: "philodendros", name: "Black Princess", tag: "Folhagem escura", light: "Luz indireta", care: basicCare, img: plantPhoto("philodendron-black-princess"), featured: true, prices: { G: 134.9 } },
  { id: "o-epipremnum-pinnatum", cat: "outras", name: "Epipremnum Pinnatum Variegata", tag: "Variegada", light: "Luz indireta clara", care: basicCare, img: plantPhoto("epipremnum-pinnatum-variegata"), variegated: true, prices: { P: 149.7, G: 499.9 } },
  { id: "o-epipremnum-verde", cat: "outras", name: "Epipremnum Pinnatum Verde", tag: "Trepadeira", light: "Luz indireta clara", care: basicCare, img: plantPhoto("epipremnum-pinnatum-verde"), prices: { G: 349.56 } },
  { id: "a-pentaphyllum", cat: "anthurios", name: "Anthurium Pentaphyllum", tag: "Folhas recortadas", light: "Luz indireta", care: basicCare, img: plantPhoto("anthurium-pentaphyllum"), prices: { P: 149.7, G: 299.9 } },
  { id: "o-singonio-variegata", cat: "outras", name: "Syngonium Variegata", tag: "Variegada", light: "Luz indireta", care: basicCare, img: plantPhoto("singonio-variegata"), variegated: true, prices: { P: 54.7, M: 64.56, G: 74.9 } },
  { id: "p-anittae", cat: "philodendros", name: "Philodendron Anittae", tag: "Folhagem tropical", light: "Luz indireta", care: basicCare, img: plantPhoto("philodendron-anittae"), prices: { M: 149.56 } },
  { id: "o-comigo-ninguem-pode", cat: "outras", name: "Comigo Ninguém Pode", tag: "Folhagem tropical", light: "Luz indireta", care: basicCare, img: plantPhoto("comigo-ninguem-pode"), prices: { "Único": 40 } },
  { id: "p-cara-de-cavalo", cat: "philodendros", name: "Philodendron Cara-de-Cavalo", tag: "Folhas recortadas", light: "Luz indireta", care: basicCare, img: plantPhoto("philodendron-cara-de-cavalo"), prices: { GG: 249.9 } },
  { id: "p-sp", cat: "philodendros", name: "Philodendron S.P.", tag: "Colecionável", light: "Luz indireta", care: basicCare, img: plantPhoto("philodendron-sp"), prices: { P: 39.9, M: 74.7, G: 99.56, GG: 149.99 } },
  { id: "al-macrorrhiza-var", cat: "alocasias", name: "Alocasia Macrorrhiza Variegata", tag: "Variegada", light: "Luz difusa ou sol da manhã", care: basicCare, img: u("1560515240-2a94a9f04ebe"), variegated: true, prices: { P: 99.49, M: 199.7, G: 299.9 } },
  { id: "o-ficus-lyrata", cat: "outras", name: "Ficus Lyrata Verde", tag: "Figueira-lira", light: "Luz indireta clara", care: basicCare, img: plantPhoto("ficus-lyrata-verde"), prices: { "Único": 60 } },
];

export const MARQUEE = [
  "Monstera Thai Constellation", "Philodendron Gergaji Gold", "Caladium Sheer Magic", "Anthurium Pentaphyllum",
  "Jiboia Marble Queen", "Philodendron Mamei", "Syngonium Variegata", "Monstera Adansonii",
];
