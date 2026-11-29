def u(i):
    return f"https://images.unsplash.com/photo-{i}?auto=format&fit=crop&w=1200&q=80"


TIPS = {
    "monsteras": "Use tutor de musgo para estimular folhas maiores. Gire o vaso a cada 15 dias e limpe as folhas com pano úmido.",
    "anthurios": "Prefere substrato bem aerado (casca de pinus, fibra de coco e perlita). Evite sol direto e mantenha umidade alta.",
    "philodendros": "Regue quando os primeiros 3 cm do substrato estiverem secos. Aduba a cada 30 dias na primavera e verão.",
    "begonias": "Regue pela base, sem molhar as folhas. Não gosta de encharcamento nem de vento frio. Belisque as pontas para encorpar.",
    "outras": "Gostam de umidade: borrife as folhas ou use um prato com pedrinhas e água sob o vaso. Use água filtrada se possível.",
    "alocasias": "Adoram calor e umidade. Mantenha o solo úmido sem encharcar e proteja do vento frio. No inverno podem perder folhas: reduza a rega que elas rebrotam.",
}

RAW = [
    ("m-deliciosa", "monsteras", "Monstera Deliciosa", "Clássico", "Luz difusa abundante, sem sol direto forte", "1 a 2x por semana, sem encharcar", "1525498128493-380d1990a112"),
    ("m-adansonii", "monsteras", "Monstera Adansonii", "Pendente", "Meia-sombra luminosa", "2x por semana no calor", "1493673272479-a20888bcee10"),
    ("m-thai", "monsteras", "Monstera Thai Constellation", "Rara", "Luz filtrada intensa", "Quando o topo do substrato secar", "1640039986048-885b4234b749"),
    ("m-vaso", "monsteras", "Monstera Deliciosa em vaso", "Pronta p/ presente", "Luz difusa", "1x por semana", "1614594975525-e45190c55d0b"),
    ("a-clarinervium", "anthurios", "Anthurium Clarinervium", "Veludo", "Luz suave e indireta", "Substrato levemente úmido, nunca encharcado", "1603436326446-74e2d65f3168"),
    ("a-crystallinum", "anthurios", "Anthurium Crystallinum", "Colecionável", "Luz filtrada", "2x por semana + umidade alta", "1744732062686-2664cf8c4a1f"),
    ("a-andraeanum", "anthurios", "Anthurium Andraeanum", "Florífero", "Luz indireta clara", "2x por semana", "1688481156464-4285423c8b39"),
    ("p-gloriosum", "philodendros", "Philodendron Melanochrysum", "Veludo", "Meia-sombra", "Quando os 3 cm do topo secarem", "1461887197298-4b315a1472f5"),
    ("al-macrorrhiza", "alocasias", "Alocasia Macrorrhiza (Orelha-de-elefante)", "Grande porte", "Luz difusa ou sol da manhã", "2 a 3x por semana no calor", "1560515240-2a94a9f04ebe"),
    ("co-esculenta", "alocasias", "Colocasia Esculenta (Taro, Malanga)", "Folhas gigantes", "Sol da manhã ou meia-sombra", "Solo sempre úmido, gosta de muita água", "1627468216348-6fd47ff50823"),
    ("b-maculata", "begonias", "Begônia Maculata", "Asa de anjo", "Luz filtrada, sem sol direto", "Quando o topo secar, pela base", "1600958004829-16421f144fd0"),
    ("b-maculata-vaso", "begonias", "Begônia Maculata em vaso", "Muda formada", "Meia-sombra luminosa", "1 a 2x por semana", "1663647733214-3286521f6660"),
    ("o-calathea", "outras", "Calathea Zebrina", "Listrada", "Sombra luminosa", "Substrato úmido + borrifar folhas", "1644154800254-92f96a999712"),
    ("o-alocasia-polly", "alocasias", "Alocasia Amazonica", "Nervuras brancas", "Luz indireta clara", "2x por semana no verão", "1675687774174-085f47ca9693"),
    ("o-alocasia", "alocasias", "Alocasia Frydek", "Escultural", "Luz filtrada", "Quando o topo secar + umidade alta", "1743428634981-f8849a8a7824"),
    ("o-mix", "outras", "Mix de folhagens", "Sob consulta", "Variada", "Orientamos você", "1599396929409-04afdd5e2a21"),
]

SEED = [
    {"id": pid, "cat": cat, "name": name, "tag": tag, "light": light, "water": water,
     "tips": TIPS[cat], "img": u(img), "available": True, "order": i}
    for i, (pid, cat, name, tag, light, water, img) in enumerate(RAW)
]

G = "https://static.prod-images.emergentagent.com/jobs/1fda9af5-46c1-4bb0-bbb3-74c60d4dd7b9/images/"
SEED += [
    {"id": "m-albo", "cat": "monsteras", "name": "Monstera Albo Variegata", "tag": "Rara", "light": "Luz filtrada intensa, sem sol direto",
     "water": "Quando o topo do substrato secar", "tips": "As partes brancas não fazem fotossíntese: dê bastante luz indireta e evite sol forte, que queima as manchas. Use tutor e substrato bem aerado.",
     "img": u("1623325943583-d658515e0889"), "available": True, "order": 3.5},
    {"id": "a-ellipticum", "cat": "anthurios", "name": "Anthurium Ellipticum", "tag": "Folhas longas", "light": "Luz indireta clara",
     "water": "2x por semana, sem encharcar", "tips": "Folhas compridas e pendentes: fica lindo em vasos altos ou suspensos. Prefere substrato aerado com casca de pinus e umidade alta.",
     "img": G + "29df28291b9eed1d0bcd53de79c4c28a2f99ee63d693aee1dcbbaa558166b93e.jpeg", "available": True, "order": 6.5},
    {"id": "p-erubescens", "cat": "philodendros", "name": "Philodendron Erubescens", "tag": "Hastes vinho", "light": "Luz difusa ou meia-sombra",
     "water": "Quando os 3 cm do topo secarem", "tips": "Trepadeira de hastes avermelhadas: ofereça um tutor para as folhas crescerem maiores. Limpe as folhas para manter o brilho.",
     "img": G + "73f1614fd1caceede3f141965cfadee188bcfd5900bd0fa2bedf9d4e1154bc78.jpeg", "available": True, "order": 9.5},
    {"id": "co-black-magic", "cat": "alocasias", "name": "Colocasia Black Magic", "tag": "Folhas negras", "light": "Luz direta suave ou meia-sombra",
     "water": "Solo sempre úmido", "tips": "Quanto mais luz (sem sol forte do meio-dia), mais escura fica a folha. Ótima em vasos grandes ou perto de lagos.",
     "img": G + "f3cd03db753720f15a0b27cf3c9a8f626826a00ac092debbd689c3f5d25cc71d.jpeg", "available": True, "order": 9.7},
    {"id": "al-zebrina", "cat": "alocasias", "name": "Alocasia Zebrina", "tag": "Hastes listradas", "light": "Luz indireta clara",
     "water": "Quando os 3 cm do topo secarem", "tips": "As hastes zebradas são o charme: gire o vaso para crescerem retas. Não deixe água parada no pratinho.",
     "img": G + "ca258d48345a7ec1f15e59e2faa9d40b74a06c899b8d92f4242038cbaa499e57.jpeg", "available": True, "order": 9.8},
]
