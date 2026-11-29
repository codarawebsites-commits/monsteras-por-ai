def u(i):
    return f"https://images.unsplash.com/photo-{i}?auto=format&fit=crop&w=1200&q=80"


TIPS = {
    "monsteras": "Use tutor de musgo para estimular folhas maiores. Gire o vaso a cada 15 dias e limpe as folhas com pano úmido.",
    "anthurios": "Prefere substrato bem aerado (casca de pinus, fibra de coco e perlita). Evite sol direto e mantenha umidade alta.",
    "philodendros": "Regue quando os primeiros 3 cm do substrato estiverem secos. Aduba a cada 30 dias na primavera e verão.",
    "begonias": "Regue pela base, sem molhar as folhas. Não gosta de encharcamento nem de vento frio. Belisque as pontas para encorpar.",
    "outras": "Gostam de umidade: borrife as folhas ou use um prato com pedrinhas e água sob o vaso. Use água filtrada se possível.",
}

RAW = [
    ("m-deliciosa", "monsteras", "Monstera Deliciosa", "Clássico", "Luz difusa abundante, sem sol direto forte", "1 a 2x por semana, sem encharcar", "1525498128493-380d1990a112"),
    ("m-adansonii", "monsteras", "Monstera Adansonii", "Pendente", "Meia-sombra luminosa", "2x por semana no calor", "1493673272479-a20888bcee10"),
    ("m-thai", "monsteras", "Monstera Thai Constellation", "Rara", "Luz filtrada intensa", "Quando o topo do substrato secar", "1636525653613-2a3a05c00759"),
    ("m-vaso", "monsteras", "Monstera Deliciosa em vaso", "Pronta p/ presente", "Luz difusa", "1x por semana", "1614594975525-e45190c55d0b"),
    ("a-clarinervium", "anthurios", "Anthurium Clarinervium", "Veludo", "Luz suave e indireta", "Substrato levemente úmido, nunca encharcado", "1603436326446-74e2d65f3168"),
    ("a-crystallinum", "anthurios", "Anthurium Crystallinum", "Colecionável", "Luz filtrada", "2x por semana + umidade alta", "1744732062686-2664cf8c4a1f"),
    ("a-andraeanum", "anthurios", "Anthurium Andraeanum", "Florífero", "Luz indireta clara", "2x por semana", "1688481156464-4285423c8b39"),
    ("p-gloriosum", "philodendros", "Philodendron Melanochrysum", "Veludo", "Meia-sombra", "Quando os 3 cm do topo secarem", "1461887197298-4b315a1472f5"),
    ("p-bipinnatifidum", "philodendros", "Philodendron Bipinnatifidum", "Grande porte", "Luz difusa ou sol da manhã", "1 a 2x por semana", "1551970634-747846a548cb"),
    ("p-xanadu", "philodendros", "Philodendron Xanadu", "Compacto", "Luz indireta", "Solo sempre levemente úmido", "1530049478161-0780526964f4"),
    ("b-maculata", "begonias", "Begônia Maculata", "Asa de anjo", "Luz filtrada, sem sol direto", "Quando o topo secar, pela base", "1600958004829-16421f144fd0"),
    ("b-maculata-vaso", "begonias", "Begônia Maculata em vaso", "Muda formada", "Meia-sombra luminosa", "1 a 2x por semana", "1663647733214-3286521f6660"),
    ("o-calathea", "outras", "Calathea Zebrina", "Listrada", "Sombra luminosa", "Substrato úmido + borrifar folhas", "1644154800254-92f96a999712"),
    ("o-alocasia-polly", "outras", "Alocasia Amazonica", "Nervuras brancas", "Luz indireta clara", "2x por semana no verão", "1675687774174-085f47ca9693"),
    ("o-alocasia", "outras", "Alocasia Frydek", "Escultural", "Luz filtrada", "Quando o topo secar + umidade alta", "1743428634981-f8849a8a7824"),
    ("o-mix", "outras", "Mix de folhagens", "Sob consulta", "Variada", "Orientamos você", "1599396929409-04afdd5e2a21"),
]

SEED = [
    {"id": pid, "cat": cat, "name": name, "tag": tag, "light": light, "water": water,
     "tips": TIPS[cat], "img": u(img), "available": True, "order": i}
    for i, (pid, cat, name, tag, light, water, img) in enumerate(RAW)
]
