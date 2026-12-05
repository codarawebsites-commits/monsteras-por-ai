from seed_plants import SEED as BASE, TIPS

G = "/images/plants/"

# id -> (popular name, short care summary, rare, variegated)
META = {
    "m-deliciosa": ("Costela-de-Adão", "Fácil de cuidar: luz clara sem sol forte e rega quando o topo do substrato secar.", False, False),
    "m-thai": ("Costela-de-Adão Variegata", "Variegada estável: precisa de bastante luz filtrada e substrato bem aerado.", True, True),
    "m-vaso": ("Costela-de-Adão", "Já formada e pronta para presentear. Luz difusa e rega semanal.", False, False),
    "m-albo": ("Costela-de-Adão Albo", "As partes brancas são sensíveis: muita luz indireta, nunca sol forte.", True, True),
    "a-clarinervium": ("Antúrio Coração de Veludo", "Folha aveludada com nervuras prata. Umidade alta e substrato leve.", True, False),
    "a-crystallinum": ("Antúrio Cristal", "Nervuras brilhantes que parecem cristal. Luz filtrada e ar úmido.", True, False),
    "a-andraeanum": ("Antúrio-vermelho", "O antúrio clássico das flores vermelhas. Luz indireta clara e rega 2x por semana.", False, False),
    "a-ellipticum": ("Antúrio-de-folha-longa", "Folhas compridas e pendentes. Lindo em vasos altos; gosta de umidade.", True, False),
    "p-gloriosum": ("Filodendro Black Gold, Veludo-dourado", "Folhas longas e aveludadas com brilho dourado. Trepadeira: precisa de tutor e umidade alta.", True, False),
    "p-erubescens": ("Filodendro-vermelho", "Hastes vinho e folhas brilhantes. Resistente, cresce bem com tutor.", False, False),
    "al-macrorrhiza": ("Orelha-de-elefante, Taioba-gigante", "Folhas enormes e eretas. Gosta de calor, luz clara e bastante água.", False, False),
    "co-esculenta": ("Taro, Inhame, Malanga", "Folhas gigantes em forma de coração. Solo sempre úmido e muita luz.", False, False),
    "co-black-magic": ("Taro-negro", "Folhas quase pretas. Quanto mais luz suave, mais escura fica.", False, False),
    "al-zebrina": ("Alocasia Zebra", "Hastes listradas como zebra. Luz indireta e sem água parada no prato.", False, False),
    "o-alocasia-polly": ("Alocasia Polly", "Folhas escuras com nervuras brancas. Calor, umidade e rega moderada.", False, False),
    "o-alocasia": ("Alocasia Veludo Verde", "Folha aveludada em forma de flecha. Luz filtrada e ar úmido.", False, False),
    "b-maculata": ("Begônia Asa-de-anjo, Begônia Bolinhas", "Folhas com bolinhas prata e verso vinho. Regue pela base, sem molhar as folhas.", False, False),
    "b-maculata-vaso": ("Begônia Asa-de-anjo", "Muda já formada. Meia-sombra luminosa e substrato sem encharcar.", False, False),
    "o-calathea": ("Maranta-zebra", "Folhas listradas que se fecham à noite. Sombra luminosa e borrifos.", False, False),
    "o-mix": ("Seleção da casa", "Combinações de folhagens escolhidas para o seu espaço. Orientamos os cuidados.", False, False),
}

# tuple: (id, cat, name, tag, popular, summary, light, water, img_hash, rare, variegated, novidade)
NEW = [
    ("al-shangrila", "alocasias", "Philodendron Shangri-la", "Folhas onduladas", "Orelha-de-elefante Shangri-la", "Folhas grandes e onduladas. Luz clara, calor e solo úmido.",
     "Luz difusa ou sol da manhã", "2x por semana no calor", "22a71c0b455c29f7016fcf07d46999b8fd1d5c8d83de8eef861c10b2a850ca43", False, False, True),
    ("co-mojito", "alocasias", "Colocasia Mojito", "Manchada", "Taro Mojito", "Cada folha vem com manchas roxas únicas. Muita luz e solo sempre úmido.",
     "Sol da manhã ou meia-sombra", "Solo sempre úmido", "b282e9cc32e9d0ed769eb43dda79219749034c076a1e83c7883c83ed6ee155e0", True, True, True),
    ("co-pinkchina", "alocasias", "Colocasia Pink China", "Hastes rosas", "Taro Rosa", "Hastes rosa-choque e folhas verdes. Ama água: ótima perto de lagos.",
     "Sol suave ou meia-sombra", "Muita água, solo encharcado ok", "2778c3667777bac49245f8c5cc0c77852507d018be6d6ed7bba1872f2c51fc37", True, False, True),
    ("p-pinkprincess", "philodendros", "Philodendron Pink Princess", "Variegada rosa", "Filodendro Princesa Rosa", "Folhas escuras com manchas rosa. Luz filtrada intensa mantém o rosa vivo.",
     "Luz filtrada intensa", "Quando o topo secar", "0794ae4c9d2d7f738f7d158a7c8f70db2bd3a08989fe646fa130d4fbd1cbc1fc", True, True, True),
    ("m-adansonii-var", "monsteras", "Monstera Adansonii Variegata", "Variegada", "Monstera Furada Variegata", "Folhas furadas com manchas creme. Luz indireta forte e umidade.",
     "Luz filtrada intensa", "2x por semana, sem encharcar", "cf42775838c95ab07b17f6600b739993b8ee76a7397c157d46779599ff97d23d", True, True, True),
    ("o-syngonium-albo", "outras", "Syngonium Albo Variegata", "Variegada", "Singônio Albo", "Folhas metade brancas. Luz clara sem sol direto e rega moderada.",
     "Luz indireta clara", "Quando o topo secar", "a0640693b934bbd7db3b6b0add662696b80014da194dbd55d00b671a42f609b8", True, True, True),
    ("al-frydek-var", "alocasias", "Alocasia Frydek Variegata", "Variegada", "Alocasia Veludo Variegata", "Veludo verde com setores menta. Luz filtrada, calor e ar úmido.",
     "Luz filtrada", "Quando o topo secar + umidade alta", "feb138c04262cd0b89714ad89f6e3f83b2a469fac5f1cd89e05f68af5160fd8f", True, True, True),
    ("cal-red", "outras", "Caladium Red Flash", "Vermelha", "Coração-de-Jesus, Tinhorão", "Folhas de coração vermelho vivo com bordas verdes. Adora calor e umidade.",
     "Luz filtrada, sem sol direto forte", "Solo levemente úmido, umidade alta", "c16346395fc6636633e241eff4da8506ea001a64e94eacab6c3bfceb4ae1e413", False, False, True),
    ("cal-white", "outras", "Caladium White Queen", "Branca", "Coração-de-Jesus Branco", "Folhas brancas translúcidas com nervuras rosa e bordas verdes. Muito decorativa.",
     "Luz filtrada", "Solo úmido, gosta de ambiente úmido", "8f99690922f3205ff45cb180c10c75842cd45d10bf75ae36f2fe7b80d7d4f44f", False, False, True),
    ("cal-pink", "outras", "Caladium Rosa", "Rosa", "Coração-de-Jesus Rosa", "Folhas de coração rosa com borda verde. Cores vibrantes na primavera e verão.",
     "Luz filtrada, sem sol direto", "Solo levemente úmido", "3d962c5269014262861256f26a1efd608f8de7132a453732c8dea189367bdcf2", False, False, True),
    ("cal-carolyn", "outras", "Caladium Carolyn Whorton", "Pintada", "Coração-de-Jesus Pintado", "Folhas rosa salpicadas de vermelho com nervuras marcadas. Uma festa de cores.",
     "Luz filtrada brilhante", "Solo úmido, umidade alta", "0b0cbad7ef2716c9ca68c3c54b59afa878642554706a67d1d872fc6b3e7b58c7", False, False, True),
    ("agl-red", "outras", "Aglaonema Red Siam", "Vermelha", "Nova-vida, Aglaonema Vermelha", "Folhas verdes com bordas rosa e vermelho intenso. Resistente e fácil de cuidar.",
     "Meia-sombra a luz indireta", "Quando o topo do substrato secar", "3edb7208457cbc67b0ed44e945501ccb09d455840cd6dd42f8a9edbee21e3f5b", False, False, True),
    ("agl-silver", "outras", "Aglaonema Silver Bay", "Prateada", "Nova-vida Prata", "Folhas largas verdes com centro prateado. Tolera pouca luz e é super resistente.",
     "Meia-sombra, tolera pouca luz", "Rega moderada, deixe secar entre regas", "6f38759bb39858c3a422c99fd2cc99a3ea22a845e7b58bd54197bf9963afcc74", False, False, True),
    ("o-jiboia", "outras", "Jiboia", "Pendente", "Jiboia-dourada, Hera-do-diabo", "Folhas de coração verdes mescladas de amarelo. Crescimento rápido e super resistente.",
     "Meia-sombra a luz indireta, tolera pouca luz", "Quando o topo do substrato secar", "504d5bb655366531b763e13e90ef6d158a9654fd657148305c1d34920376b130", False, False, True),
    ("o-jiboia-marble", "outras", "Jiboia Marble Queen", "Variegada", "Jiboia Rainha de Mármore", "Folhas marmorizadas de branco e verde. Linda pendente ou em tutor.",
     "Luz indireta clara (mais luz = mais branco)", "Quando o topo secar, sem encharcar", "cb5a4eb6c0c8637b82ca2d3686f142a083ead5174dddabc056e99ff551812c27", False, True, True),
    ("o-jiboia-neon", "outras", "Jiboia Neon", "Verde-limão", "Jiboia Neon", "Folhas verde-limão vibrantes. Quanto mais luz suave, mais neon ficam.",
     "Luz indireta clara", "Quando o topo do substrato secar", "24214648ef8aa2177c5fd67dbc6397d550e473db213d74dbc7bc8912e2fe575f", False, False, True),
    ("o-samambaia", "outras", "Samambaia Americana", "Clássica", "Samambaia-espada, Paulistinha", "Fronde cheia e arqueada de verde vivo. Adora umidade e luz suave.",
     "Meia-sombra, luz indireta suave", "Substrato sempre úmido + umidade alta", "91cdae8a264ca3f053dc941f2a297a9e14881b1acbf31e0251ee5a826878a2f3", False, False, True),
    ("o-samambaia-azul", "outras", "Samambaia Azul", "Azulada", "Blue Star Fern, Phlebodium", "Frondes onduladas de tom azul-esverdeado e rizomas felpudos. Mais fácil que a maioria das samambaias.",
     "Luz indireta clara a meia-sombra", "Deixe o topo secar levemente entre regas", "5ae73bd6830b5679ef0fcd41d0a96ce7281568242107dbdaf5ec8761a8e9bc02", False, False, True),
    ("o-samambaia-metro", "outras", "Samambaia Metro", "Compacta", "Samambaia-renda", "Frondes delicadas e rendadas, porte compacto. Perfeita para banheiros iluminados.",
     "Meia-sombra luminosa", "Substrato sempre úmido, nunca secar de todo", "fa0fe506717d64597fb857b31a22ec720ae6289be2cb70f8ca37698ccb8feff3", False, False, True),
    ("co-illustris", "alocasias", "Colocasia Illustris", "Folhas negras", "Taro Imperial, Orelha-de-elefante-negra", "Folhas aveludadas quase pretas com nervuras verdes. Ama calor, luz e muita água.",
     "Sol da manhã ou meia-sombra", "Solo sempre úmido, gosta de muita água", "174561a6be986018735f38c2d23c43b9f4744922f4c84f96dcc83fa70225cd0d", False, False, True),
    ("p-billietiae", "philodendros", "Philodendron Billietiae", "Pecíolo laranja", "Filodendro Billietiae", "Folhas longas e onduladas com pecíolos (hastes) laranja vibrante. Um colecionável de destaque.",
     "Luz filtrada intensa, sem sol direto", "Quando os 3 cm do topo secarem", "bed02ba0af484e5341fda898d0c0e1528c4e0d27aa624f97fba22667ac484da2", True, False, True),
    ("p-narrow", "philodendros", "Philodendron Narrow", "Folhas recortadas", "Filodendro Jungle Boogie", "Folhas compridas e profundamente serrilhadas, visual exuberante. Cresce bem com tutor.",
     "Luz difusa ou meia-sombra", "Quando o topo do substrato secar", "c158fc922ed7679b6aa3b1243522f4e7541e6774f96cb072ae5d95309d341a70", False, False, True),
]

REMOVED = {"m-adansonii", "o-jiboia-variegata", "o-syngonium-albo"}
ORDER_OVERRIDE = {"p-billietiae": -1}
FEATURED = {"p-billietiae", "m-thai", "cal-red", "o-jiboia-marble", "p-black-princess", "p-gergaji-gold"}

# more natural-looking photos for previously generated images
IMG_OVERRIDES = {
    "a-ellipticum": G + "0efa32f02249658e53ece5f17d7f4a5c1ccba81be49caff5e606a82cd6b946e7.webp",
    "p-erubescens": G + "c00e6da67487815ec789ac1061fb66808f7122f4c296cecc4cb7e2af780eedec.webp",
    "co-black-magic": G + "3380b8fee7ef5f08ca985749569a79b0f1f5191f2c1b9278a0c30cce203d9d32.webp",
    "al-zebrina": G + "758a23b3b66ecef0ca3dd8aef153f25fb9c17c8f277bfac73aa0760a5f12f56f.webp",
    "p-gloriosum": G + "a511dc39915e5086edf4e90c54757d9e042e2bedcbddcf2e3c5382edaf7b469b.webp",
    "b-maculata-vaso": G + "ece9aefde5d4496c5e7d982066f135dd61d92229d70fae4a0f94ab8bf314420b.webp",
}
NAME_OVERRIDES = {"al-macrorrhiza": "Alocasia Macrorrhiza", "co-esculenta": "Colocasia Esculenta"}

ORDER = {"monsteras": 0, "anthurios": 1, "philodendros": 2, "alocasias": 3, "begonias": 4, "outras": 5}


NEW_TIPS = {
    "al-shangrila": "Gosta de calor e umidade. Mantenha o solo úmido sem encharcar e proteja do vento frio; no inverno reduza a rega.",
    "co-mojito": "Cada folha nova vem com manchas diferentes. Quanto mais luz suave, mais contraste. Aduba a cada 15 dias no verão.",
    "co-pinkchina": "Planta de brejo: aceita solo encharcado e até vaso dentro d'água rasa. Fica linda perto de lagos e fontes.",
    "p-pinkprincess": "Para manter o rosa, dê bastante luz filtrada e retire folhas totalmente rosas (não fazem fotossíntese). Use tutor.",
    "m-adansonii-var": "As partes creme queimam com sol direto. Mantenha umidade alta e substrato aerado; pode ser pendente ou com tutor.",
    "o-syngonium-albo": "Corte folhas que voltarem totalmente verdes para manter a variegação. Luz clara indireta e rega moderada.",
    "al-frydek-var": "Sensível a excesso de água: regue só com o topo seco. Umidade alta e luz filtrada mantêm o veludo bonito.",
    "cal-red": "No inverno pode perder as folhas e entrar em repouso: reduza a rega que ela rebrota no calor. Gosta de muita umidade e calor.",
    "cal-white": "As folhas finas pedem umidade alta: borrife ou use pratinho com pedras e água. Evite sol forte que queima as folhas claras.",
    "cal-pink": "Planta de bulbo: no frio descansa e rebrota na primavera. Mantenha o solo úmido e o ambiente aquecido.",
    "cal-carolyn": "Quanto mais calor e umidade, mais vibrante fica. Protege do vento frio e do sol direto do meio-dia.",
    "agl-red": "Ótima para quem é iniciante: tolera esquecimentos e pouca luz. Para as cores ficarem intensas, dê luz indireta clara.",
    "agl-silver": "Super resistente e tolera cantos com pouca luz. Deixe o substrato secar um pouco entre as regas para não apodrecer a raiz.",
    "o-jiboia": "Praticamente indestrutível e de crescimento rápido. Fica linda pendente ou subindo em tutor de musgo. Pode enraizar na água.",
    "o-jiboia-marble": "Para manter o branco, dê bastante luz indireta; com pouca luz volta a ficar mais verde. Belisque as pontas para encorpar.",
    "o-jiboia-neon": "As folhas novas são as mais neon. Luz clara indireta realça a cor; sol direto queima. Deixe secar um pouco entre as regas.",
    "o-samambaia": "O segredo é umidade: borrife as frondes, use pratinho com pedras e água ou deixe num banheiro iluminado. Nunca deixe secar por completo.",
    "o-samambaia-azul": "Phlebodium perdoa esquecimentos e aceita mais luz. Os rizomas azulados rastejam pela superfície — não os enterre. Use substrato bem aerado.",
    "o-samambaia-metro": "Gosta de ar úmido e luz suave. Mantenha o substrato sempre úmido e longe de ar-condicionado e vento seco.",
    "co-illustris": "Quanto mais luz suave, mais escura e aveludada fica a folha. Adora água e calor; no inverno pode descansar e rebrota na primavera.",
    "p-billietiae": "O charme são os pecíolos laranja: dê luz filtrada forte para realçá-los. Use tutor de musgo e mantenha umidade alta.",
    "p-narrow": "Folhas recortadas que adoram umidade e um tutor para subir. Luz indireta e rega quando o topo secar deixam a planta cheia.",
}



# Plantas do frontend que não estavam em nenhum seed (espelho de frontend/src/data/plants.js).
# Sem elas, o sync não atualizava os preços dessas plantas no banco — o site usava só o
# fallback do frontend. A Monstera Adansonii (m-adansonii) fica de fora de propósito:
# ela está em REMOVED (duplicata antiga no banco) e o preço dela vive só no frontend.
# A foto do Epipremnum Pinnatum Verde é provisória (mesma da variegata) — a confirmar com o Víctor.
NEW2 = [
    {"id": "p-bipinnatifidum", "cat": "philodendros", "name": "Philodendron Bipinnatifidum", "tag": "Grande porte",
     "popular": "", "summary": "", "light": "Luz difusa", "water": "Rega semanal",
     "img": "https://images.unsplash.com/photo-1551970634-747846a548cb?auto=format&fit=crop&w=800&q=75&fm=webp",
     "rare": False, "variegated": False, "novidade": False, "featured": False, "note": "", "pot": "", "potGuide": False,
     "prices": {"P": 49.9, "G": 99.7}, "oldPrices": None},
    {"id": "p-xanadu", "cat": "philodendros", "name": "Philodendron Xanadu", "tag": "Compacto",
     "popular": "", "summary": "", "light": "Luz indireta", "water": "Solo úmido",
     "img": G + "philodendron-xanadu.webp",
     "rare": False, "variegated": False, "novidade": False, "featured": False, "note": "", "pot": "", "potGuide": False,
     "prices": {"P": 49.56}, "oldPrices": None},
    {"id": "p-gergaji-gold", "cat": "philodendros", "name": "Philodendron Gergaji Gold", "tag": "Folhas douradas",
     "popular": "", "summary": "", "light": "Luz indireta clara", "water": "Regue quando o topo do substrato começar a secar.",
     "img": G + "philodendron-gergaji-gold.webp",
     "rare": False, "variegated": False, "novidade": False, "featured": True, "note": "", "pot": "", "potGuide": False,
     "prices": {"G": 199.7}, "oldPrices": None},
    {"id": "p-warscewiczii-aurea", "cat": "philodendros", "name": "Philodendron Warscewiczii 'Aurea'", "tag": "Aurea",
     "popular": "Selloum Gold · Filodendro Neon Gold", "summary": "", "light": "Luz indireta clara", "water": "Regue quando o topo do substrato começar a secar.",
     "img": G + "philodendron-warscewiczii-aurea.webp",
     "rare": True, "variegated": False, "novidade": False, "featured": False, "note": "", "pot": "", "potGuide": False,
     "prices": {"M": 99.9, "G": 199.56}, "oldPrices": None},
    {"id": "cal-sheer-magic", "cat": "outras", "name": "Caladium Sheer Magic", "tag": "Caladium",
     "popular": "", "summary": "", "light": "Luz filtrada", "water": "Mantenha o substrato levemente úmido.",
     "img": G + "caladium-sheer-magic.webp",
     "rare": False, "variegated": False, "novidade": False, "featured": False, "note": "", "pot": "", "potGuide": False,
     "prices": {"P": 49.7, "M": 99.9, "G": 119.56}, "oldPrices": None},
    {"id": "o-jiboia-neon-gold", "cat": "outras", "name": "Jiboia Neon/Gold", "tag": "Folhas neon",
     "popular": "", "summary": "", "light": "Luz indireta", "water": "Regue quando o topo do substrato começar a secar.",
     "img": G + "jiboia-neon-gold.webp",
     "rare": False, "variegated": False, "novidade": False, "featured": False, "note": "", "pot": "", "potGuide": False,
     "prices": {"P": 49.56, "M": 99.9, "Cuia": 54.9, "Tutor G": 299.7}, "oldPrices": None},
    {"id": "p-houtianum", "cat": "philodendros", "name": "Philodendron Houtonianum", "tag": "Folhagem tropical",
     "popular": "", "summary": "", "light": "Luz indireta", "water": "Regue quando o topo do substrato começar a secar.",
     "img": G + "philodendron-houtianum.webp",
     "rare": False, "variegated": False, "novidade": False, "featured": False, "note": "", "pot": "", "potGuide": False,
     "prices": {"G": 154.9}, "oldPrices": None},
    {"id": "p-roxo-congo", "cat": "philodendros", "name": "Roxo Congo", "tag": "Folhas arroxeadas",
     "popular": "", "summary": "", "light": "Luz indireta", "water": "Regue quando o topo do substrato começar a secar.",
     "img": G + "roxo-congo.webp",
     "rare": False, "variegated": False, "novidade": False, "featured": False, "note": "", "pot": "", "potGuide": False,
     "prices": {"M": 99.7, "GG": 499.56}, "oldPrices": None},
    {"id": "p-green-congo", "cat": "philodendros", "name": "Green Congo", "tag": "Folhas verdes",
     "popular": "", "summary": "", "light": "Luz indireta", "water": "Regue quando o topo do substrato começar a secar.",
     "img": G + "green-congo.webp",
     "rare": False, "variegated": False, "novidade": False, "featured": False, "note": "", "pot": "", "potGuide": False,
     "prices": {"P": 79.9, "M": 124.7, "G": 299.56}, "oldPrices": None},
    {"id": "p-imperial-green", "cat": "philodendros", "name": "Imperial Green", "tag": "Porte escultural",
     "popular": "", "summary": "", "light": "Luz indireta", "water": "Regue quando o topo do substrato começar a secar.",
     "img": G + "imperial-green.webp",
     "rare": False, "variegated": False, "novidade": False, "featured": False, "note": "", "pot": "", "potGuide": False,
     "prices": {"M": 149.9}, "oldPrices": None},
    {"id": "p-mamei", "cat": "philodendros", "name": "Philodendron Mamei", "tag": "Folhas prateadas",
     "popular": "", "summary": "", "light": "Luz indireta clara", "water": "Regue quando o topo do substrato começar a secar.",
     "img": G + "philodendron-mamei.webp",
     "rare": False, "variegated": False, "novidade": False, "featured": False, "note": "", "pot": "", "potGuide": False,
     "prices": {"M": 181.7}, "oldPrices": None},
    {"id": "p-black-princess", "cat": "philodendros", "name": "Black Princess", "tag": "Folhagem escura",
     "popular": "", "summary": "", "light": "Luz indireta", "water": "Regue quando o topo do substrato começar a secar.",
     "img": G + "philodendron-black-princess.webp",
     "rare": False, "variegated": False, "novidade": False, "featured": True, "note": "", "pot": "", "potGuide": False,
     "prices": {"G": 134.9}, "oldPrices": None},
    {"id": "o-epipremnum-pinnatum", "cat": "outras", "name": "Epipremnum Pinnatum Variegata", "tag": "Variegada",
     "popular": "", "summary": "", "light": "Luz indireta clara", "water": "Regue quando o topo do substrato começar a secar.",
     "img": G + "epipremnum-pinnatum-variegata.webp",
     "rare": False, "variegated": True, "novidade": False, "featured": False, "note": "", "pot": "", "potGuide": False,
     "prices": {"P": 149.7, "G": 499.9}, "oldPrices": None},
    {"id": "o-epipremnum-verde", "cat": "outras", "name": "Epipremnum Pinnatum Verde", "tag": "Trepadeira",
     "popular": "", "summary": "", "light": "Luz indireta clara", "water": "Regue quando o topo do substrato começar a secar.",
     "img": G + "epipremnum-pinnatum-variegata.webp",
     "rare": False, "variegated": False, "novidade": False, "featured": False, "note": "", "pot": "", "potGuide": False,
     "prices": {"G": 349.56}, "oldPrices": None},
    {"id": "a-pentaphyllum", "cat": "anthurios", "name": "Anthurium Pentaphyllum", "tag": "Folhas recortadas",
     "popular": "", "summary": "", "light": "Luz indireta", "water": "Regue quando o topo do substrato começar a secar.",
     "img": G + "anthurium-pentaphyllum.webp",
     "rare": False, "variegated": False, "novidade": False, "featured": False, "note": "", "pot": "", "potGuide": False,
     "prices": {"P": 149.7, "G": 299.9}, "oldPrices": None},
    {"id": "o-singonio-variegata", "cat": "outras", "name": "Syngonium Variegata", "tag": "Variegada",
     "popular": "", "summary": "", "light": "Luz indireta", "water": "Regue quando o topo do substrato começar a secar.",
     "img": G + "singonio-variegata.webp",
     "rare": False, "variegated": True, "novidade": False, "featured": False, "note": "", "pot": "", "potGuide": False,
     "prices": {"P": 54.7, "M": 64.56, "G": 74.9}, "oldPrices": None},
    {"id": "p-anittae", "cat": "philodendros", "name": "Philodendron Anittae", "tag": "Folhagem tropical",
     "popular": "", "summary": "", "light": "Luz indireta", "water": "Regue quando o topo do substrato começar a secar.",
     "img": G + "philodendron-anittae.webp",
     "rare": False, "variegated": False, "novidade": False, "featured": False, "note": "", "pot": "", "potGuide": False,
     "prices": {"M": 149.56}, "oldPrices": None},
    {"id": "o-comigo-ninguem-pode", "cat": "outras", "name": "Comigo Ninguém Pode", "tag": "Folhagem tropical",
     "popular": "", "summary": "", "light": "Luz indireta", "water": "Regue quando o topo do substrato começar a secar.",
     "img": G + "comigo-ninguem-pode.webp",
     "rare": False, "variegated": False, "novidade": False, "featured": False, "note": "", "pot": "", "potGuide": False,
     "prices": {"Único": 40}, "oldPrices": None},
    {"id": "p-cara-de-cavalo", "cat": "philodendros", "name": "Philodendron Cara-de-Cavalo", "tag": "Folhas recortadas",
     "popular": "", "summary": "", "light": "Luz indireta", "water": "Regue quando o topo do substrato começar a secar.",
     "img": G + "philodendron-cara-de-cavalo.webp",
     "rare": False, "variegated": False, "novidade": False, "featured": False, "note": "", "pot": "", "potGuide": False,
     "prices": {"GG": 249.9}, "oldPrices": None},
    {"id": "p-sp", "cat": "philodendros", "name": "Philodendron S.P.", "tag": "Colecionável",
     "popular": "", "summary": "", "light": "Luz indireta", "water": "Regue quando o topo do substrato começar a secar.",
     "img": G + "philodendron-sp.webp",
     "rare": False, "variegated": False, "novidade": False, "featured": False, "note": "", "pot": "", "potGuide": False,
     "prices": {"P": 39.9, "M": 74.7, "G": 99.56, "GG": 149.99}, "oldPrices": None},
    {"id": "al-macrorrhiza-var", "cat": "alocasias", "name": "Alocasia Macrorrhiza Variegata", "tag": "Variegada",
     "popular": "", "summary": "", "light": "Luz difusa ou sol da manhã", "water": "Regue quando o topo do substrato começar a secar.",
     "img": "https://images.unsplash.com/photo-1560515240-2a94a9f04ebe?auto=format&fit=crop&w=800&q=75&fm=webp",
     "rare": False, "variegated": True, "novidade": False, "featured": False, "note": "", "pot": "", "potGuide": False,
     "prices": {"P": 99.49, "M": 199.7, "G": 299.9}, "oldPrices": None},
    {"id": "o-ficus-lyrata", "cat": "outras", "name": "Ficus Lyrata Verde", "tag": "Figueira-lira",
     "popular": "", "summary": "", "light": "Luz indireta clara", "water": "Regue quando o topo do substrato começar a secar.",
     "img": G + "ficus-lyrata-verde.webp",
     "rare": False, "variegated": False, "novidade": False, "featured": False, "note": "", "pot": "", "potGuide": False,
     "prices": {"Único": 60}, "oldPrices": None},
]

# Preços por tamanho (P/M/G/GG) das plantas NEW — tabela final do Víctor (2026-12-05).
PRICES_NEW = {
    "al-shangrila": {"P": 49.99, "M": 99.7, "G": 149.56},
    "co-mojito": {"P": 99.79, "M": 199.9, "G": 399.56},
    "co-pinkchina": {"P": 99.9, "M": 199.49, "G": 299.7},
    "p-pinkprincess": {"G": 137.5},
    "m-adansonii-var": {"M": 1499.7},
    "o-syngonium-albo": {"P": 54.7, "M": 64.56, "G": 74.9},
    "al-frydek-var": {"P": 499.7},
    "cal-red": {"P": 56.9, "M": 64.7, "G": 104.56},
    "cal-white": {"P": 61.9, "M": 69.7, "G": 99.49},
    "cal-pink": {"P": 59.7, "M": 99.9, "G": 139.56},
    "cal-carolyn": {"P": 49.9, "M": 99.79, "G": 149.99},
    "agl-red": {"P": 49.7, "M": 99.9, "G": 149.56},
    "agl-silver": {"P": 49.9, "M": 99.7, "G": 149.99},
    "o-jiboia": {"P": 49.7, "M": 99.9, "Tutor": 249.9},
    "o-jiboia-marble": {"P": 49.9, "M": 99.56, "Cuia": 54.7, "Tutor G": 299.9},
    "o-jiboia-neon": {"P": 49.56, "M": 99.9, "Cuia": 54.9, "Tutor G": 299.7},
    "o-samambaia": {"Cuia": 74.9},
    "o-samambaia-azul": {"Cuia": 149.7},
    "o-samambaia-metro": {"Cuia": 499.56},
    "co-illustris": {"P": 49.56, "M": 99.9, "G": 149.7},
    "p-billietiae": {"G": 249.7},
    "p-narrow": {"G": 94.9},
}
# Observação da Jiboia — SÓ nas #52 (verde) e #53 (Marble Queen), como o Víctor pediu.
NOTES_NEW = {
    "o-jiboia": "Com bastante luz indireta, esta jiboia fica marmorizada, como a Marble Queen. Se preferir, compre direto a variegata.",
    "o-jiboia-marble": "Para manter o branco, dê bastante luz indireta — com pouca luz ela volta a ficar mais verde. A Jiboia verde também fica marmorizada conforme o sol.",
}
# Guia de tamanhos de pote (P = pote 9, demais em palavras) — SÓ onde ele mencionou pote/cuia.
POTGUIDE_NEW = {"o-jiboia-marble", "o-jiboia-neon", "o-samambaia", "o-samambaia-azul", "o-samambaia-metro"}


def _enrich(p):
    popular, summary, rare, varieg = META.get(p["id"], ("", "", False, False))
    return {**p, "popular": popular, "summary": summary, "rare": rare, "variegated": varieg, "novidade": False,
            "tag": "Colecionável" if p["tag"] == "Rara" else p["tag"],
            "img": IMG_OVERRIDES.get(p["id"], p["img"]), "name": NAME_OVERRIDES.get(p["id"], p["name"])}


SEED = [_enrich(p) for p in BASE] + [
    {"id": i, "cat": c, "name": n, "tag": t, "popular": pop, "summary": s, "light": li, "water": w, "tips": NEW_TIPS[i],
     "img": G + img + ".webp", "available": True, "rare": r, "variegated": v, "novidade": nov,
     "order": ORDER_OVERRIDE.get(i, ORDER[c] * 100 + 50 + k),
     "prices": PRICES_NEW.get(i), "oldPrices": None, "note": NOTES_NEW.get(i, ""), "pot": "", "potGuide": i in POTGUIDE_NEW}
    for k, (i, c, n, t, pop, s, li, w, img, r, v, nov) in enumerate(NEW)
] + [{**p, "tips": TIPS[p["cat"]], "available": True} for p in NEW2]
SEED = [{**p, "order": p["order"] if p["id"] in {x[0] for x in NEW} else ORDER[p["cat"]] * 100 + idx} for idx, p in enumerate(SEED)]
SEED = [{**p, "stock": (3 if p.get("rare") else 4 if p.get("novidade") else 8), "featured": p["id"] in FEATURED} for p in SEED]
