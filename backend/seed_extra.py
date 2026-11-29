from seed_plants import SEED as BASE

G = "https://static.prod-images.emergentagent.com/jobs/1fda9af5-46c1-4bb0-bbb3-74c60d4dd7b9/images/"

# id -> (popular name, short care summary, rare, variegated)
META = {
    "m-deliciosa": ("Costela-de-Adão", "Fácil de cuidar: luz clara sem sol forte e rega quando o topo do substrato secar.", False, False),
    "m-adansonii": ("Monstera Furada, Janela-de-Adão", "Pendente e rápida. Gosta de umidade e luz indireta; ótima em vasos suspensos.", False, False),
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

NEW = [
    ("al-shangrila", "alocasias", "Alocasia Shangri-la", "Folhas onduladas", "Orelha-de-elefante Shangri-la", "Folhas grandes e onduladas. Luz clara, calor e solo úmido.",
     "Luz difusa ou sol da manhã", "2x por semana no calor", "22a71c0b455c29f7016fcf07d46999b8fd1d5c8d83de8eef861c10b2a850ca43", False, False),
    ("co-mojito", "alocasias", "Colocasia Mojito", "Manchada", "Taro Mojito", "Cada folha vem com manchas roxas únicas. Muita luz e solo sempre úmido.",
     "Sol da manhã ou meia-sombra", "Solo sempre úmido", "b282e9cc32e9d0ed769eb43dda79219749034c076a1e83c7883c83ed6ee155e0", True, True),
    ("co-pinkchina", "alocasias", "Colocasia Pink China", "Hastes rosas", "Taro Rosa", "Hastes rosa-choque e folhas verdes. Ama água: ótima perto de lagos.",
     "Sol suave ou meia-sombra", "Muita água, solo encharcado ok", "2778c3667777bac49245f8c5cc0c77852507d018be6d6ed7bba1872f2c51fc37", True, False),
    ("p-pinkprincess", "philodendros", "Philodendron Pink Princess", "Variegada rosa", "Filodendro Princesa Rosa", "Folhas escuras com manchas rosa. Luz filtrada intensa mantém o rosa vivo.",
     "Luz filtrada intensa", "Quando o topo secar", "0794ae4c9d2d7f738f7d158a7c8f70db2bd3a08989fe646fa130d4fbd1cbc1fc", True, True),
    ("m-adansonii-var", "monsteras", "Monstera Adansonii Variegata", "Variegada", "Monstera Furada Variegata", "Folhas furadas com manchas creme. Luz indireta forte e umidade.",
     "Luz filtrada intensa", "2x por semana, sem encharcar", "cf42775838c95ab07b17f6600b739993b8ee76a7397c157d46779599ff97d23d", True, True),
    ("o-syngonium-albo", "outras", "Syngonium Albo Variegata", "Variegada", "Singônio Albo", "Folhas metade brancas. Luz clara sem sol direto e rega moderada.",
     "Luz indireta clara", "Quando o topo secar", "a0640693b934bbd7db3b6b0add662696b80014da194dbd55d00b671a42f609b8", True, True),
    ("al-frydek-var", "alocasias", "Alocasia Frydek Variegata", "Variegada", "Alocasia Veludo Variegata", "Veludo verde com setores menta. Luz filtrada, calor e ar úmido.",
     "Luz filtrada", "Quando o topo secar + umidade alta", "feb138c04262cd0b89714ad89f6e3f83b2a469fac5f1cd89e05f68af5160fd8f", True, True),
]

# more natural-looking photos for previously generated images
IMG_OVERRIDES = {
    "a-ellipticum": G + "0efa32f02249658e53ece5f17d7f4a5c1ccba81be49caff5e606a82cd6b946e7.jpeg",
    "p-erubescens": G + "c00e6da67487815ec789ac1061fb66808f7122f4c296cecc4cb7e2af780eedec.jpeg",
    "co-black-magic": G + "3380b8fee7ef5f08ca985749569a79b0f1f5191f2c1b9278a0c30cce203d9d32.jpeg",
    "al-zebrina": G + "758a23b3b66ecef0ca3dd8aef153f25fb9c17c8f277bfac73aa0760a5f12f56f.jpeg",
    "p-gloriosum": G + "a511dc39915e5086edf4e90c54757d9e042e2bedcbddcf2e3c5382edaf7b469b.jpeg",
    "b-maculata-vaso": G + "ece9aefde5d4496c5e7d982066f135dd61d92229d70fae4a0f94ab8bf314420b.jpeg",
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
}


def _enrich(p):
    popular, summary, rare, varieg = META.get(p["id"], ("", "", False, False))
    return {**p, "popular": popular, "summary": summary, "rare": rare, "variegated": varieg,
            "tag": "Colecionável" if p["tag"] == "Rara" else p["tag"],
            "img": IMG_OVERRIDES.get(p["id"], p["img"]), "name": NAME_OVERRIDES.get(p["id"], p["name"])}


SEED = [_enrich(p) for p in BASE] + [
    {"id": i, "cat": c, "name": n, "tag": t, "popular": pop, "summary": s, "light": li, "water": w, "tips": NEW_TIPS[i],
     "img": G + img + ".jpeg", "available": True, "rare": r, "variegated": v, "order": ORDER[c] * 100 + 50 + k}
    for k, (i, c, n, t, pop, s, li, w, img, r, v) in enumerate(NEW)
]
SEED = [{**p, "order": p["order"] if p["id"] in {x[0] for x in NEW} else ORDER[p["cat"]] * 100 + idx} for idx, p in enumerate(SEED)]
