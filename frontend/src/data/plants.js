const u = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`;
const plantPhoto = (filename) => `/images/plants/${filename}.jpg`;

export const STORE = {
  name: "Monsteras por aí",
  whatsapp: "5564992998746",
  whatsappDisplay: "(64) 99299-8746",
  instagram: "@monsterasporai",
  instagramUrl: "https://instagram.com/monsterasporai",
  facebookUrl: "https://www.facebook.com/share/g/1QB7GW1DUG/?mibextid=wwXIfr",
  pickup: "Retirada em Goiatuba ou entrega local. Para outras regiões, consulte disponibilidade e frete.",
  delivery: "Entrega local em Goiatuba. Para outros endereços e cidades, consulte disponibilidade e frete pelo WhatsApp.",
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

export const IMG = {
  heroLeaf: plantPhoto("monstera-thai-constellation"),
  canopy: u("1636525653613-2a3a05c00759"),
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

const basicCare = "Regue quando o topo do substrato começar a secar.";

export const PLANTS = [
  { id: "m-deliciosa", cat: "monsteras", name: "Monstera Deliciosa", tag: "Clássico", light: "Luz difusa", care: "Rega moderada", img: u("1636525653613-2a3a05c00759") },
  { id: "m-thai", cat: "monsteras", name: "Monstera Thai Constellation", tag: "Rara", light: "Luz filtrada", care: "Substrato aerado", img: plantPhoto("monstera-thai-constellation") },
  { id: "m-vaso", cat: "monsteras", name: "Monstera Deliciosa em vaso", tag: "Pronta p/ presente", light: "Luz difusa", care: "Rega semanal", img: u("1614594975525-e45190c55d0b") },
  { id: "a-clarinervium", cat: "anthurios", name: "Anthurium Clarinervium", tag: "Veludo", light: "Luz suave", care: "Substrato drenável", img: u("1603436326446-74e2d65f3168") },
  { id: "a-crystallinum", cat: "anthurios", name: "Anthurium Crystallinum", tag: "Colecionável", light: "Luz filtrada", care: "Umidade alta", img: u("1744732062686-2664cf8c4a1f") },
  { id: "a-andraeanum", cat: "anthurios", name: "Anthurium Andraeanum", tag: "Florífero", light: "Luz indireta", care: "Rega moderada", img: u("1688481156464-4285423c8b39") },
  { id: "p-gloriosum", cat: "philodendros", name: "Philodendron Melanochrysum", tag: "Veludo", light: "Meia-sombra", care: "Rega moderada", img: u("1461887197298-4b315a1472f5") },
  { id: "p-bipinnatifidum", cat: "philodendros", name: "Philodendron Bipinnatifidum", tag: "Grande porte", light: "Luz difusa", care: "Rega semanal", img: u("1551970634-747846a548cb") },
  { id: "p-xanadu", cat: "philodendros", name: "Philodendron Xanadu", tag: "Compacto", light: "Luz indireta", care: "Solo úmido", img: plantPhoto("philodendron-xanadu") },
  { id: "b-maculata", cat: "begonias", name: "Begônia Maculata", tag: "Asa de anjo", light: "Luz filtrada", care: "Sem encharcar", img: u("1600958004829-16421f144fd0") },
  { id: "b-maculata-vaso", cat: "begonias", name: "Begônia Maculata em vaso", tag: "Muda formada", light: "Meia-sombra", care: "Umidade média", img: u("1663647733214-3286521f6660") },
  { id: "o-calathea", cat: "outras", name: "Calathea Zebrina", tag: "Listrada", light: "Sombra luminosa", care: "Borrifar folhas", img: u("1644154800254-92f96a999712") },
  { id: "o-alocasia-polly", cat: "outras", name: "Alocasia Amazonica", tag: "Nervuras brancas", light: "Luz indireta", care: "Rega moderada", img: plantPhoto("alocasia-amazonica") },
  { id: "o-alocasia", cat: "outras", name: "Alocasia Frydek", tag: "Escultural", light: "Luz filtrada", care: "Umidade alta", img: plantPhoto("alocasia-frydek") },
  { id: "o-mix", cat: "outras", name: "Mix de folhagens", tag: "Sob consulta", light: "Variada", care: "Orientamos você", img: u("1599396929409-04afdd5e2a21") },
  { id: "p-gergaji-gold", cat: "philodendros", name: "Philodendron Gergaji Gold", tag: "Folhas douradas", light: "Luz indireta clara", care: basicCare, img: plantPhoto("philodendron-gergaji-gold"), featured: true },
  { id: "p-warscewiczii-aurea", cat: "philodendros", name: "Philodendron Warscewiczii 'Aurea'", popular: "Selloum Gold · Filodendro Neon Gold", tag: "Aurea", light: "Luz indireta clara", care: basicCare, img: plantPhoto("philodendron-warscewiczii-aurea"), rare: true },
  { id: "cal-sheer-magic", cat: "outras", name: "Caladium Sheer Magic", tag: "Caladium", light: "Luz filtrada", care: "Mantenha o substrato levemente úmido.", img: plantPhoto("caladium-sheer-magic") },
  { id: "o-jiboia-neon-gold", cat: "outras", name: "Jiboia Neon/Gold", tag: "Folhas neon", light: "Luz indireta", care: basicCare, img: plantPhoto("jiboia-neon-gold") },
  { id: "m-adansonii", cat: "monsteras", name: "Monstera Adansonii", tag: "Folhas recortadas", light: "Luz indireta", care: "Regue quando o substrato começar a secar.", img: plantPhoto("monstera-adansonii") },
  { id: "p-houtianum", cat: "philodendros", name: "Philodendron Houtianum", tag: "Folhagem tropical", light: "Luz indireta", care: basicCare, img: plantPhoto("philodendron-houtianum") },
  { id: "p-roxo-congo", cat: "philodendros", name: "Roxo Congo", tag: "Folhas arroxeadas", light: "Luz indireta", care: basicCare, img: plantPhoto("roxo-congo") },
  { id: "p-green-congo", cat: "philodendros", name: "Green Congo", tag: "Folhas verdes", light: "Luz indireta", care: basicCare, img: plantPhoto("green-congo") },
  { id: "p-imperial-green", cat: "philodendros", name: "Imperial Green", tag: "Porte escultural", light: "Luz indireta", care: basicCare, img: plantPhoto("imperial-green") },
  { id: "p-mamei", cat: "philodendros", name: "Philodendron Mamei", tag: "Folhas prateadas", light: "Luz indireta clara", care: basicCare, img: plantPhoto("philodendron-mamei") },
  { id: "o-jiboia-variegata", cat: "outras", name: "Jiboia Variegata", tag: "Variegada", light: "Luz indireta clara", care: basicCare, img: plantPhoto("jiboia-variegata"), variegated: true },
  { id: "p-black-princess", cat: "philodendros", name: "Black Princess", tag: "Folhagem escura", light: "Luz indireta", care: basicCare, img: plantPhoto("philodendron-black-princess"), featured: true },
  { id: "o-epipremnum-pinnatum", cat: "outras", name: "Epipremnum Pinnatum Variegata", tag: "Variegada", light: "Luz indireta clara", care: basicCare, img: plantPhoto("epipremnum-pinnatum-variegata"), variegated: true },
  { id: "a-pentaphyllum", cat: "anthurios", name: "Anthurium Pentaphyllum", tag: "Folhas recortadas", light: "Luz indireta", care: basicCare, img: plantPhoto("anthurium-pentaphyllum") },
  { id: "o-singonio-variegata", cat: "outras", name: "Singônio Variegata", tag: "Variegada", light: "Luz indireta", care: basicCare, img: plantPhoto("singonio-variegata"), variegated: true },
  { id: "p-anittae", cat: "philodendros", name: "Philodendron Anittae", tag: "Folhagem tropical", light: "Luz indireta", care: basicCare, img: plantPhoto("philodendron-anittae") },
  { id: "o-comigo-ninguem-pode", cat: "outras", name: "Comigo Ninguém Pode", tag: "Folhagem tropical", light: "Luz indireta", care: basicCare, img: plantPhoto("comigo-ninguem-pode") },
  { id: "p-cara-de-cavalo", cat: "philodendros", name: "Philodendron Cara-de-Cavalo", tag: "Folhas recortadas", light: "Luz indireta", care: basicCare, img: plantPhoto("philodendron-cara-de-cavalo") },
  { id: "p-sp", cat: "philodendros", name: "Philodendron S.P.", tag: "Colecionável", light: "Luz indireta", care: basicCare, img: plantPhoto("philodendron-sp") },
  { id: "o-singonio-variegata-verde", cat: "outras", name: "Singônio Variegata (Verde)", tag: "Variegada", light: "Luz indireta", care: basicCare, img: plantPhoto("singonio-variegata-verde"), variegated: true },
];

export const MARQUEE = [
  "Monstera Thai Constellation", "Philodendron Gergaji Gold", "Caladium Sheer Magic", "Anthurium Pentaphyllum",
  "Jiboia Variegata", "Philodendron Mamei", "Singônio Variegata", "Monstera Adansonii",
];
