---
title: "Detská nemocnica zverejnila open-source nástroj na analýzu bedier zo súborov STL"
description: "Rady Children's Health uvoľnila 30. novembra softvér ACES pre iné nemocnice a výskumníkov."
cover: "/images/library/lib-3dp-farm-2/cover.webp"
coverAlt: "Viacero 3D tlačiarní pracujúcich vedľa seba"
coverCredit: "Foto: syvwlch / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Bot_Farm!_(5820500487).jpg"
tags: [it-správy, maker, 3D tlač, open source]
date: 2026-12-06 08:45
---

Rady Children's Health zo San Diega uvoľnila ako open source svoj softvér ACES (Acetabular Coverage Evaluation Software). Nástroj meria anatómiu bedrového kĺbu z 3D modelov panvy pacientov. Oznámili ho 30. novembra, napísal 3D Printing Industry 7. decembra.

## Čo ACES meria

ACES pracuje so snímkami pacientov, ktoré už boli prevedené na 3D modely, konkrétne s modelmi panvy vo formáte STL, ktorý sa používa pri 3D tlači. Z nich meria tvar a orientáciu bedrového kĺbu, povrch a objem a pokrytie acetabula, teda nakoľko hlavica stehennej kosti sedí v jamke bedrového kĺbu. Slabé pokrytie je znakom dysplázie bedrového kĺbu, jedného zo stavov, na ktorých posúdenie je softvér určený.

Nástroj porovná namerané hodnoty so zavedenými referenčnými súbormi dát a vytvorí vizuálne správy, kde sa anatómia pacienta odchyľuje od normy. Exportuje tabuľky Excel, obrázky a súbory STL. Lekári a výskumníci v Rady ho používajú na analýzu tvaru bedra a štúdium stavov, ktoré postihujú deti. Je určený pre detských aj dospelých pacientov vo výskume a plánovaní liečby.

## Kto ho vytvoril

ACES vyvinulo Orthopedics and Scoliosis Center nemocnice Rady Children's Hospital San Diego spolu s laboratóriom Helen and Will Webster Foundation 3D Innovations Lab. Pre verejné vydanie bol kód prepísaný do Pythonu.

Podľa Vidyadhara Upasaniho, detského ortopéda a vedúceho Orthopedics and Scoliosis Center nemocnice, je anatómia každého pacienta jedinečná a pochopenie týchto rozdielov je kľúčové pre informované rozhodnutia o liečbe. Justin Ryan, riaditeľ 3D Innovations Lab, uviedol, že otvorené vydanie nástrojov má dať ostatným príležitosť prispieť novými nápadmi a vylepšeniami.

## Prečo tu záleží na otvorenom kóde

Nemocnice čoraz viac používajú 3D modely a 3D tlač na plánovanie operácií, no softvér na analýzu takých modelov býva drahý alebo viazaný na jedného dodávateľa. Otvorený nástroj umožní iným nemocniciam a výskumníkom overiť metódu, používať rovnaké merania a porovnávať výsledky medzi štúdiami. 3D Printing Industry neuviedol licenciu ani podrobnosti klinického overenia.

Kód je dostupný na [GitHube](https://github.com/rchsd/ACES/) a viac o laboratóriu je na [stránke 3D Innovations Lab](https://www.rchsd.org/programs-services/3d-innovations-lab/).

Zdroj: [3D Printing Industry](https://3dprintingindustry.com/news/pediatric-hospital-open-sources-hip-analysis-tool-that-works-on-stl-models-257744/), 7. decembra 2026
