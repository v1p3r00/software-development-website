---
title: "Patent Nintenda opisuje bezstratovú kompresiu s AI, vďaka ktorej by sa na karty Switch 2 zmestilo viac"
description: "Prihláška US 2026/0406103 A1 zverejnená 17. decembra využíva malé neurónové siete na predpovedanie herných dát bajt po bajte. Patent nepotvrdzuje produkt."
cover: "/images/library/lib-gaming-handheld/cover.webp"
coverAlt: "Prenosná herná konzola s veľkým displejom"
coverCredit: "Foto: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:PlayStation-Vita-1101-FL.jpg"
tags: [it-správy, gaming, nintendo]
date: 2026-12-19 07:10
image: /articles/switch-2-patent-ai-compression/share-sk.jpg
---

Patentová prihláška Nintenda zverejnená v Spojených štátoch 17. decembra 2026 opisuje bezstratovú kompresnú metódu postavenú na malých neurónových sieťach. Wccftech, ktorý o prihláške informoval 18. decembra po upozornení služby na sledovanie patentov Patentlyze, sa domnieva, že technika by mohla umožniť, aby sa na 64 GB herné karty a 256 GB internej pamäte konzoly Switch 2 zmestilo viac hier. Ako pri každom patente ide o smer výskumu, nie o potvrdenú funkciu.

## Ako metóda funguje

Prihláška s číslom US 2026/0406103 A1 pracuje s každým súborom ako s obyčajným prúdom bajtov. Podľa výkladu Wccftech má proces niekoľko krokov:

- Herné súbory sa rozdelia na úseky v miestach, kde sa mení vzor bajtov, a malé súbory sa zoskupia.
- Pre každý úsek sa natrénuje malá neurónová sieť, ktorá predpovedá nasledujúci bajt. Tréning obsahuje penalizáciu za veľkosť, takže sieť vyvažuje vlastnú veľkosť a presnosť predpovede.
- Váhy siete sa zaokrúhlia na mocniny dvoch a potom sa znova skomprimujú druhým kodérom. Uložený model má nakoniec približne 1 až 40 kilobajtov.
- Pri dekompresii systém spustí rovnakú sieť, použije uložené opravy tam, kde sa predpoveď mýlila, a presne obnoví pôvodné bajty.

Keďže metóda pracuje so surovými bajtmi, nie je viazaná na konkrétny typ dát. V princípe by sa dala použiť na herný kód, zvuk, textúry aj iné obrázky. Wccftech uvádza ako deklarovaný cieľ "to reduce file size without impacting a system's performance", teda zmenšiť súbory bez vplyvu na výkon systému.

## Cena za to

Tréning sietí je pomalý, podľa Wccftech môže trvať hodiny až týždne. Patent túto prácu presúva na stranu vývojára: Nintendo alebo herné štúdio by tréning spúšťalo na vlastných systémoch pri zostavovaní hry. Konzola hráča by spúšťala len dekodér, teda rýchlu časť procesu.

Prediktívna kompresia tohto typu je v informatike známa myšlienka a mimo hier už existujú kompresory, ktoré modelujú dáta neurónovými sieťami. Prihláška opisuje spôsob, ako tento prístup prakticky využiť pri distribúcii hier, s drobnými modelmi pre jednotlivé úseky a s oddelením drahého kódovania od lacného dekódovania.

## Prečo je úložisko na Switch 2 dôležité

Úložisko je pri Switch 2 opakovanou témou. Konzola má 256 GB internej pamäte a jej herné karty majú v konfigurácii, ktorú uvádza Wccftech, najviac 64 GB. Veľké hry od externých vydavateľov sa nie vždy zmestia a niektorí vydavatelia vydali krabicové verzie, ktoré obsahujú len kľúč na stiahnutie hry. Lepšia kompresia by teoreticky umožnila dostať na kartu viac plných hier a do internej pamäte viac titulov.

Wccftech pristupuje k hraniciam vlastnej analýzy opatrne. Podľa webu je abstrakt patentu ťažko zrozumiteľný a vysvetlenie je jeho vlastnou interpretáciou. Upozorňuje tiež, že Nintendo môže jednoducho vyrábať väčšie karty, takže 64 GB nie je pevný strop.

## Čo nevieme

Firmy ako Nintendo patentujú mnoho nápadov, z ktorých sa nikdy nestane produkt. Prihláška podľa dostupných informácií neuvádza, kedy a či sa metóda použije, a Wccftech neuvádza kompresné pomery pre skutočné herné dáta. Nintendo žiadnu novú kompresnú technológiu pre konzolu neohlásilo.

Článok vychádza z výkladu jediného webu, nezávislá analýza v čase písania nebola k dispozícii.

## Čo to znamená pre vás

Pre majiteľov Switch 2 sa dnes nič nemení. Ak by Nintendo takúto metódu zaviedlo, prínos by prišiel nenápadne: menšie sťahovanie, viac hier na kartu a viac miesta v internej pamäti, bez spomalenia načítania, ak je dekodér naozaj taký rýchly, ako patent tvrdí. Kým to Nintendo alebo vývojári nepotvrdia, berte to ako jeden z mnohých možných smerov, nie ako prichádzajúcu funkciu, a ak vaša knižnica rastie, naďalej počítajte s kartou microSD Express.

Zdroj: [Wccftech](https://wccftech.com/nintendo-switch-2-patent-fit-more-games-on-64-gb-cartridges-256-gb-storage/)
