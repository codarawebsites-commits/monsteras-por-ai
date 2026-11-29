const u = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`;

export const STORE = {
  name: "Monsteras por aí",
  whatsapp: "5564992998746",
  whatsappDisplay: "(64) 99299-8746",
  instagram: "@monsterasporai",
  instagramUrl: "https://instagram.com/monsterasporai",
  facebookUrl: "https://www.facebook.com/share/g/1QB7GW1DUG/?mibextid=wwXIfr",
  pickup: "Retire em Goiatuba ou combine a entrega.",
  city: "Goiatuba · Goiás",
};

export const waLink = (plant, sold = false) => {
  const msg = plant && sold
    ? `Olá, Monsteras por aí! Vi que a muda de ${plant} está esgotada. Podem me avisar quando chegar?`
    : plant
    ? `Olá, Monsteras por aí! Quero encomendar uma muda de ${plant}. Está disponível?`
    : "Olá, Monsteras por aí! Quero conhecer as mudas disponíveis.";
  return `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg)}`;
};

export const IMG = {
  heroLeaf: u("1525498128493-380d1990a112"),
  canopy: u("1636525653613-2a3a05c00759"),
  dark: u("1493673272479-a20888bcee10"),
  jungle: u("1551970634-747846a548cb"),
  philo: u("1461887197298-4b315a1472f5"),
  variegada: "https://static.prod-images.emergentagent.com/jobs/1fda9af5-46c1-4bb0-bbb3-74c60d4dd7b9/images/0794ae4c9d2d7f738f7d158a7c8f70db2bd3a08989fe646fa130d4fbd1cbc1fc.jpeg",
};

export const CATEGORIES = [
  { id: "monsteras", label: "Monsteras", blurb: "Fenestrações icônicas, do clássico ao colecionável." },
  { id: "anthurios", label: "Anthurios", blurb: "Veludo, nervuras prateadas e formas esculturais." },
  { id: "philodendros", label: "Philodendros", blurb: "Folhas largas, dramáticas e de crescimento vigoroso." },
  { id: "alocasias", label: "Alocasias & Colocasias", blurb: "Orelhas-de-elefante, taros e folhas gigantes e esculturais." },
  { id: "begonias", label: "Begônias", blurb: "Pintas, versos vinho e padrões hipnotizantes." },
  { id: "variegadas", label: "Variegadas", blurb: "Folhas pintadas de branco, creme e rosa — as joias da coleção." },
  { id: "outras", label: "Outras folhagens", blurb: "Calatheas e outras preciosidades de folha." },
];

export const PLANTS = [
  { id: "m-deliciosa", cat: "monsteras", name: "Monstera Deliciosa", tag: "Clássico", light: "Luz difusa", care: "Rega moderada", img: u("1525498128493-380d1990a112") },
  { id: "m-adansonii", cat: "monsteras", name: "Monstera Adansonii", tag: "Pendente", light: "Meia-sombra", care: "Gosta de umidade", img: u("1493673272479-a20888bcee10") },
  { id: "m-thai", cat: "monsteras", name: "Monstera Thai Constellation", tag: "Rara", light: "Luz filtrada", care: "Substrato aerado", img: u("1636525653613-2a3a05c00759") },
  { id: "m-vaso", cat: "monsteras", name: "Monstera Deliciosa em vaso", tag: "Pronta p/ presente", light: "Luz difusa", care: "Rega semanal", img: u("1614594975525-e45190c55d0b") },
  { id: "a-clarinervium", cat: "anthurios", name: "Anthurium Clarinervium", tag: "Veludo", light: "Luz suave", care: "Substrato drenável", img: u("1603436326446-74e2d65f3168") },
  { id: "a-crystallinum", cat: "anthurios", name: "Anthurium Crystallinum", tag: "Colecionável", light: "Luz filtrada", care: "Umidade alta", img: u("1744732062686-2664cf8c4a1f") },
  { id: "a-andraeanum", cat: "anthurios", name: "Anthurium Andraeanum", tag: "Florífero", light: "Luz indireta", care: "Rega moderada", img: u("1688481156464-4285423c8b39") },
  { id: "p-gloriosum", cat: "philodendros", name: "Philodendron Melanochrysum", tag: "Veludo", light: "Meia-sombra", care: "Rega moderada", img: u("1461887197298-4b315a1472f5") },
  { id: "p-bipinnatifidum", cat: "philodendros", name: "Philodendron Bipinnatifidum", tag: "Grande porte", light: "Luz difusa", care: "Rega semanal", img: u("1551970634-747846a548cb") },
  { id: "p-xanadu", cat: "philodendros", name: "Philodendron Xanadu", tag: "Compacto", light: "Luz indireta", care: "Solo úmido", img: u("1530049478161-0780526964f4") },
  { id: "b-maculata", cat: "begonias", name: "Begônia Maculata", tag: "Asa de anjo", light: "Luz filtrada", care: "Sem encharcar", img: u("1600958004829-16421f144fd0") },
  { id: "b-maculata-vaso", cat: "begonias", name: "Begônia Maculata em vaso", tag: "Muda formada", light: "Meia-sombra", care: "Umidade média", img: u("1663647733214-3286521f6660") },
  { id: "o-calathea", cat: "outras", name: "Calathea Zebrina", tag: "Listrada", light: "Sombra luminosa", care: "Borrifar folhas", img: u("1644154800254-92f96a999712") },
  { id: "o-alocasia-polly", cat: "outras", name: "Alocasia Amazonica", tag: "Nervuras brancas", light: "Luz indireta", care: "Rega moderada", img: u("1675687774174-085f47ca9693") },
  { id: "o-alocasia", cat: "outras", name: "Alocasia Frydek", tag: "Escultural", light: "Luz filtrada", care: "Umidade alta", img: u("1743428634981-f8849a8a7824") },
  { id: "o-mix", cat: "outras", name: "Mix de folhagens", tag: "Sob consulta", light: "Variada", care: "Orientamos você", img: u("1599396929409-04afdd5e2a21") },
];

export const MARQUEE = ["Monstera Deliciosa", "Anthurium Clarinervium", "Philodendron Melanochrysum", "Begônia Maculata", "Alocasia", "Calathea", "Thai Constellation", "Adansonii"];
