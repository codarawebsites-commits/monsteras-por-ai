# PRD — Monsteras por aí

## Original problem statement
"quero criar um site com enfasectotal em vendas se plantas de folhas, monsteras, anthurios, philodendros, etc. quero uma lqnding page com botoes para whatsaap instagram, tudo em um tema verde vivo, verde claro, brqnco, e bannera de plqntas"
Answers: Monsteras por ai / WhatsApp 64 99299-8746 / @monsterasporao / Goiatuba - GO. Categories with products + "encomendar mudas pelo WhatsApp" button. No prices. Include Begônias and other foliage plants.

## Architecture
React landing page only (no backend use). framer-motion + lenis. Data in src/data/plants.js. Components in src/components/.

## User personas
Plant lovers in Goiatuba/GO region looking for foliage seedlings; collectors of rare plants.

## Core requirements
- Green vivid / light green / white theme, plant banners
- WhatsApp + Instagram buttons
- Categories: Monsteras, Anthurios, Philodendros, Begônias, Outras folhagens; product cards with pre-filled WhatsApp order link; no prices

## Implemented (2026-11-29)
- Hero with masked line reveal, clipped arch image with parallax + 3D tilt, rotating badge
- Slow plant-name marquee, bento collection banners (filter catalog on click), Instagram banner
- Catalog with animated category tabs, 16 plants, "Encomendar muda" WhatsApp links
- Rare-plant spotlight, 3-step how-to, footer contacts/location, floating WhatsApp button
- Logo + SVG favicon; responsive at 390px

## Backlog
- P1: Replace stock photos with real store photos
- P1: Admin to edit plants/availability
- P2: Instagram feed embed, testimonials, delivery area info
