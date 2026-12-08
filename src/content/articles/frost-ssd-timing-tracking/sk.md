---
title: "Weby môžu sledovať aktivitu podľa časovania SSD"
description: "Technika FROST meria odozvu SSD cez úložisko OPFS v prehliadači."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "Kamery CCTV na okraji strechy"
coverCredit: "Foto: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-správy, bezpečnosť, súkromie, web]
date: 2026-05-29 14:15
---

Výskumný tím z Technickej univerzity v Grazi ukázal, že webová stránka dokáže meraním časovania SSD zistiť, čo ešte návštevník na počítači robí. Help Net Security 29. mája 2026 informoval o technike FROST, ktorej názov je skratkou „Fingerprinting Remotely using OPFS-based SSD Timing“.

## Ako útok funguje

FROST je útok bočným kanálom. Nečíta žiadne súbory. Namiesto toho meria drobné časové rozdiely spôsobené súperením o SSD, ktoré vzniká, keď viacero programov naraz používa ten istý disk. Keď iná aplikácia alebo stránka intenzívne číta a zapisuje, diskové operácie útočníka sa spomaľujú v rozpoznateľnom vzore.

Útok beží ako JavaScript v prehliadači. Využíva Origin Private File System (OPFS), funkciu prehliadača, ktorá každej stránke dáva vlastné rýchle lokálne úložisko. Stačí navštíviť stránku s útočným kódom. Nie je potrebný malvér, rozšírenie prehliadača, ďalšie oprávnenia ani inštalácia.

## Čo môže prezradiť

V štúdii tím z TU Graz (Hannes Weissteiner, Tobias Weiser, Roland Czerny, Sudheendra Raghav Neela, Fabian Rauscher a Daniel Gruss) spolu s Jonasom Juffingerom z Liebherr-Transportation Systems uvádza konkrétne výsledky. V uzavretom teste s 50 najpopulárnejšími stránkami FROST určil, ktorá stránka bola otvorená v inom prehliadači, so skóre F1 88,95 percenta. Desať predinštalovaných aplikácií macOS rozpoznal so skóre F1 95,83 percenta. Každé meranie trvalo 10 sekúnd.

Tím vytvoril aj skrytý kanál cez súperenie o SSD, ktorým si dva programy môžu vymieňať dáta bez priameho spojenia. Na Linuxe dosiahol približne 662 a na macOS až 892 bitov za sekundu. V testoch útočná stránka bežala v Chrome a dokázala zachytiť aj aktivitu v Safari.

## Obmedzenia

Útok má jasné obmedzenia. Vidí len aktivitu na tom istom SSD, nedáva priamy prístup k súborom a neprelomí sandbox prehliadača. Dlhšie merania potrebujú veľký súbor OPFS, ktorý si používateľ môže všimnúť v úložisku využívanom stránkou. Chrome a Safari povoľujú súbory OPFS do 60 percent miesta na disku, Firefox do 10 percent alebo 10 GB na stránku.

## Ako reagovali výrobcovia prehliadačov

Tím FROST nahlásil Googlu, Mozille a Apple. Projekt Chromium nepovažuje fingerprinting za bezpečnostnú zraniteľnosť. Apple ho označil za mimo rozsahu, ale ochranu môže doplniť neskôr, a Mozilla hlásenie v čase zverejnenia prijala bez nápravných opatrení.

Štúdia navrhuje niekoľko obranných opatrení: obmedziť úložisko OPFS pre stránky bez povolenia na trvalé ukladanie, sledovať veľké zápisy a upozorňovať používateľov, obmedziť časovače s vysokým rozlíšením pri používaní OPFS alebo vyžadovať výslovné povolenie pre OPFS, čo by však zhoršilo použiteľnosť. Podľa štúdie prináša rastúci prístup webu k hardvéru aj nové výzvy pre bezpečnosť a súkromie.

Písali o tom aj: [Štúdia TU Graz (PDF)](https://hannesweissteiner.com/pdfs/frost.pdf)

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/05/29/website-tracking-ssd-activity-research/), 29. mája 2026
