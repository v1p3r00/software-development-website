---
title: "Open source prepis Counter-Strike 2 dosiahol 945 000 súhrnných FPS na jednej GPU Nvidia"
description: "Projekt cs2.c pod licenciou MIT prestavuje mapy a fyziku CS2 v C, C++ a CUDA. Rekordné číslo pochádza z paralelných simulácií pri 64x64 pixeloch na tréning AI."
cover: "/images/library/lib-gaming-pc-2/cover.webp"
coverAlt: "Herné PC so svietiacimi komponentmi za skleneným bokom"
coverCredit: "Foto: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming-PC_20240426_HOF2496-HDR_RAW-Export.png"
tags: [it-správy, hry, open source, umelá inteligencia]
date: 2026-12-13 07:43
image: /articles/cs2-rewrite-945000-fps/share-sk.jpg
---

Elliot Arledge zverejňuje projekt cs2.c, nezávislú rekonštrukciu hry Counter-Strike 2 od Valve napísanú v jazykoch C, C++ a Nvidia CUDA. Podľa autora projektu dokáže na jedinej karte Nvidia RTX PRO 6000 Blackwell vykresliť približne 945 000 snímok za sekundu. Projekt bol predstavený na sieti X a v sobotu o ňom informoval web Wccftech. Kód je na GitHube pod licenciou MIT.

Číslo treba brať s rezervou. Nejde o snímkovú frekvenciu jednej hry, ale o súhrnný výkon tisícov malých simulácií bežiacich naraz v rozlíšení 64 x 64 pixelov. Cieľom projektu je tréning agentov umelej inteligencie, nie hranie.

## Čo projekt prestavuje

Podľa popisu na GitHube je cs2.c engine a raytracer vytvorený metódou clean room, ktorý reimplementuje časti Counter-Strike 2. Podporuje všetkých sedem súťažných máp Active Duty a 492 zbalených 3D modelov. Napodobňuje pohyb pri 64 Hz, súboje, spätný ráz zbraní a fyziku granátov a zvláda aj skinning kostí na GPU a dáta osvetlenia a postprocessingu od Valve.

Vykresľovanie má dve cesty: čisto CUDA renderer a vetvu postavenú na Nvidia OptiX 9, ktorá využíva RT jadrá kariet RTX. Súčasťou repozitára je aj živý interaktívny server s frekvenciou 64 Hz a knižnica s rozhraním pre C.

Projekt neobsahuje kód, mapy, modely ani textúry od Valve. Na skompilovanie skutočných máp je potrebná vlastná inštalácia Counter-Strike 2 zo Steamu. Vyžaduje GPU Nvidia generácie Ampere, Ada, Hopper alebo Blackwell.

## Ako čítať benchmark

Zverejnená tabuľka ukazuje, ako rýchlo výkon klesá s rozlíšením. Na mape Dust2 dosahuje vetva OptiX pri 64 x 64 hodnotu 944 606 FPS, pri 128 x 128 to je 305 424 FPS a pri 256 x 256 už 90 899 FPS. Inferno pri rovnakých rozlíšeniach dáva 743 471, 250 572 a 76 474 FPS. Pri 720p v plnej kvalite s natívnym rendererom klesne výkon na 441 FPS na Dust2 a 389 FPS na Inferne.

Podľa dokumentácie benchmarku, ktorú cituje Wccftech, zodpovedá najvyššia hodnota približne 29 519 súčasným simuláciám Dust2 pri 32 FPS, pričom každé prostredie zaberá asi 16 KB videopamäte bez zdieľaných dát.

Popis projektu meria aj podobnosť obrazu so skutočnou hrou. V porovnaní so skutočnými snímkami z CS2 dosahuje plný 720p renderer PSNR približne 18,2 až 20,6 dB, čo README pripisuje prvkom HUD, dynamickému osvetleniu a problémom so synchronizáciou záznamov. Na doladenie vizuálnej presnosti poslúžili záznamy z datasetu CounterStrike-1K na Hugging Face.

Wccftech nespomína nezávislé overenie výsledkov a sám zdôrazňuje, že bežná verzia hry sa vďaka tomu k miliónu FPS ani nepriblíži.

## Prečo vznikol

Posilňované učenie potrebuje obrovské množstvo skúseností. Ak na jednej karte beží naraz desaťtisíce kópií zápasu, agent AI ich nazbiera oveľa rýchlejšie ako z jedného skutočného herného klienta. Rovnaká logika stojí aj za inými simulátormi akcelerovanými na GPU, ktoré sa používajú v robotike a vo výskume hernej AI.

## Čo to znamená pre vás

Pre hráčov sa nič nemení, Counter-Strike 2 pobeží tak ako doteraz. Vývojári a výskumníci so záujmom o hernú AI však dostávajú otvorený kód, ktorý ukazuje, kam sa dá výkon posunúť úzko zameraným enginom natívnym pre GPU. Na vyskúšanie treba novšiu kartu Nvidia, samostatne stiahnuté hlavičky OptiX 9 a legálnu kópiu herných súborov.

Zdroj: [Wccftech](https://wccftech.com/developer-rewrites-counter-strike-2-from-scratch-achieves-a-mind-blowing-945000-fps-on-a-single-nvidia-gpu/), [cs2.c na GitHube](https://github.com/Infatoshi/cs2.c)
