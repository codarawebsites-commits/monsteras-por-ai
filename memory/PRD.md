# PRD — Monsteras por aí

## Original problem statement
"quero criar um site com enfasectotal em vendas se plantas de folhas, monsteras, anthurios, philodendros, etc. quero uma lqnding page com botoes para whatsaap instagram, tudo em um tema verde vivo, verde claro, brqnco, e bannera de plqntas"
Answers: Monsteras por ai / WhatsApp 64 99299-8746 / Instagram @monsterasporai (corrected) / Goiatuba - GO. Categories with products + "encomendar mudas pelo WhatsApp". No prices. Include Begônias and other foliage.
Iteration 2: Guia de cuidados per plant; Instagram gallery (official API, automatic); admin panel to add/edit/mark sold-out (photo upload; admin codarawebsites@gmail.com). Rename Philodendron Gloriosum -> Philodendron Melanochrysum.

## Architecture
React (framer-motion, lenis, react-router) + FastAPI + MongoDB. backend/shop.py (plants CRUD, upload, instagram proxy/cache), auth.py (JWT admin, bcrypt, brute-force), storage.py (Emergent object storage), seed_plants.py. Soft delete for plants.

## User personas
Plant lovers in Goiatuba/GO; rare-plant collectors; store owner (admin).

## Core requirements
- Green/white theme, plant banners, WhatsApp + Instagram buttons
- Catalog by category, WhatsApp order links, no prices
- Care guide per plant; sold-out state; admin panel; Instagram feed

## Implemented
- 2026-11-29: Landing page (hero, marquee, bento, catalog, spotlight, how-to, footer, floating WA)
- 2026-11-29: Plants in MongoDB, care-guide dialog, sold-out badge + "Avisar quando chegar", admin /admin/login + /admin (CRUD, photo upload, availability switch), Instagram gallery section (hidden until token set), handle fixed to @monsterasporai, Melanochrysum rename
- 2026-11-29: Added Monstera Albo Variegata, Anthurium Ellipticum, Philodendron Erubescens (AI-generated photos for the last two); Thai Constellation photo replaced (19 plants)
- 2026-11-29: Removed (soft-delete) Philodendron Bipinnatifidum & Xanadu; new category "Alocasias & Colocasias" with Alocasia Macrorrhiza, Colocasia Esculenta, Colocasia Black Magic (AI photo), Alocasia Zebrina (AI photo), + moved Alocasia Amazonica/Frydek (21 plants)
- 2026-11-29: Redesign: soft fixed Philodendron gloriosum leaf background, light-brown/sand accents, light info cards over plant photos; fields popular name + care summary + rare + variegated; "Variegadas" tab; buttons "Quero essa!" / "Encomendar mudas"; Facebook group link (nav, hero, bento, footer); pickup phrase in care guide/footer; 7 new plants (Shangri-la, Mojito, Pink China, Pink Princess, Adansonii Var., Syngonium Albo, Frydek Var.); more natural AI photos; admin form extended. Seed source = backend/seed_extra.py; preview DB sync via scripts/sync_plants.py (28 plants)
- 2026-11-29: Added 4 Caladiums (Red Flash, White Queen, Rosa, Carolyn Whorton) + 2 Aglaonemas (Red Siam, Silver Bay) in "Outras folhagens" with AI photos (34 plants). New `novidade` field (model + admin toggle `plant-novidade-checkbox`) → gold pulsing "Novidade" badge on PlantCard. Highlighted "Variegadas" banner in Bento collections (clicks → filters catalog to variegadas). Verified e2e via Playwright.
- 2026-11-29: Added 3 Jiboias (Jiboia, Marble Queen, Neon) + 3 Samambaias (Americana, Azul, Metro) in "Outras folhagens" + Colocasia Illustris (alocasias), all AI photos & full care fields (40 active plants). Removed (soft-delete via REMOVED set in seed_extra) plain Monstera Adansonii — Adansonii Variegata kept. waLink(plant, sold, rare): rare plants now send fixed WhatsApp message "...qual me recomendaria, alguma que tenha no ateliê?" (PlantCard + CareDialog). Verified e2e via Playwright.

## Backlog
- P0: Instagram token (INSTAGRAM_ACCESS_TOKEN, INSTAGRAM_USER_ID) from user
- P1: Claude AI feature (pending user answer: client plant assistant vs auto tips in admin)
- P1: Real store photos; admin password change
- P2: Testimonials, delivery info
