---
title: "Grafické karty na Linuxe: vedie RTX 5090, AMD sa približuje v ray tracingu, Intel zaostáva"
description: "Phoronix porovnal 11 kariet NVIDIA, AMD a Intel s aktuálnymi ovládačmi v hrách, výpočtoch a AI. Ovládače AMD a Intel sa v roku 2026 zlepšili."
cover: "/images/library/lib-gaming-pc-2/cover.webp"
coverAlt: "Herné PC so svietiacimi komponentmi za skleneným bokom"
coverCredit: "Foto: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming-PC_20240426_HOF2496-HDR_RAW-Export.png"
tags: [it-správy, linux, hardware]
date: 2026-12-30 07:17
image: /articles/linux-gpu-comparison-end-of-2026/share-sk.jpg
---

Phoronix zverejnil 29. decembra 2026 koncoročné porovnanie grafických kariet na Linuxe. Otestoval 11 aktuálnych modelov od firiem NVIDIA, AMD a Intel v hrách, grafických testoch, výpočtoch a pri lokálnej AI. V grafoch, ktoré sme si pozreli, aj v celkovom priemere bola najrýchlejšia NVIDIA GeForce RTX 5090. Ovládače pre AMD a Intel sa však počas roka zlepšili.

## Čo sa testovalo

- **NVIDIA:** GeForce RTX 5060 Ti, RTX 5070, RTX 5080 a RTX 5090
- **AMD:** Radeon RX 9060 XT, RX 9070, RX 9070 GRE a RX 9070 XT
- **Intel:** Arc B570, Arc B580 a Arc Pro B70

Operačným systémom bol CachyOS s jadrom Linux 7.3. Karty AMD a Intel používali open source ovládače Mesa 26.3.3, karty NVIDIA vlastný ovládač výrobcu vo verzii 620.85.02.

Článok uvádza podrobné výsledky v grafoch, preto tu opisujeme poradie a postrehy autora a počty snímok neuvádzame.

## NVIDIA je na čele sama

RTX 5090 vyhrala testy hry Cyberpunk 2077 v rozlíšení 4K pri každom zobrazenom nastavení kvality. Prvá bola aj v hrách HITMAN 3 a DiRT Rally 2.0, v 3DMarku a vo výpočtových testoch OpenCL. Ray tracing je realistický výpočet svetla a odrazov. Karty RTX 5080 a RTX 5090 sú v ňom podľa autora stále prevažne samostatnou triedou.

Výsledok neprekvapuje. RTX 5090 je najvyššia karta spoločnosti NVIDIA pre bežných zákazníkov a výsledky podľa autora väčšinou zodpovedali očakávaniam.

## AMD sa posunula

Open source ovládač AMD pre grafické rozhranie Vulkan sa volá RADV. Jeho ray tracing sa zlepšoval počas celého roka 2026. V teste GravityMark držali karty Radeon RX 9000 krok s kartami NVIDIA lepšie než v niektorých starších porovnaniach tohto webu.

## Intel sa zlepšil, má však dve slabiny

Aj karty Intel Arc dopadli v 3DMarku lepšie než predtým. Phoronix to pripisuje novému kompilátoru shaderov Jay, teda časti ovládača, ktorá prekladá grafický kód pre čip.

Zostávajú dva problémy:

- **Ray tracing.** Karty Intel majú podľa autora na Linuxe ešte kus cesty, kým v ňom budú konkurencieschopné.
- **Čakanie pri AI.** Pri lokálnom spustení jazykových modelov trvalo kartám Intel veľmi dlho, kým vypísali prvé slovo odpovede. Článok označuje Intel za výrazne zaostávajúceho v odozve. V množstve textu vytvoreného za sekundu si karty výrobcov konkurovali.

## Čo to znamená pre vás

Najrýchlejšia karta je málokedy najrozumnejší nákup. Napríklad DiRT Rally 2.0 sa podľa článku dá bez problémov hrať na väčšine moderných kariet.

- Ak hráte na Linuxe a chcete open source ovládače, pozrite si ako prvú sériu Radeon RX 9000, a to aj na mierny ray tracing.
- Ak je pre vás najdôležitejší ray tracing v 4K alebo najvyšší výpočtový výkon, vedie NVIDIA, budete však závislí od jej vlastného ovládača.
- Karta Intel môže stačiť na nenáročné hranie. Ak ju chcete na lokálny AI chat, dobre si to rozmyslite.
- Používajte novú distribúciu. Test bežal na Linuxe 7.3 a Mese 26.3 a staršiemu systému môžu opísané zlepšenia chýbať.

Pred kúpou si nájdite grafy pre hry a programy, ktoré naozaj používate, a porovnajte ich s miestnymi cenami a so zdrojom vo vašom počítači.

Zdroj: [Phoronix](https://www.phoronix.com/review/linux-graphics-eoy2026)
