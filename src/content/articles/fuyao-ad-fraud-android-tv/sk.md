---
title: "Reklamný podvod Fuyao bežal na lacných boxoch s Android TV"
description: "Podľa Bitsight využíval predinštalované aplikácie, falošné identifikátory, weby z AI a rezidenčné proxy."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Sieťové prepínače s prepojovacími káblami"
coverCredit: "Foto: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-správy, bezpečnosť, malvér]
date: 2026-07-31 15:45
---

Bezpečnostná firma Bitsight odhalila reklamný podvod, ktorý bežal na lacných TV boxoch s Androidom a ktorého logika vznikla pomocou nástrojov umelej inteligencie a programovacieho nástroja pre deti. O zisteniach 31. júla 2026 informoval Help Net Security. Bitsight operáciu nazýva Fuyao a odhaduje, že mohla zarábať až okolo 40 miliónov dolárov ročne.

## Ako sa na to prišlo

Vyšetrovanie začalo výskumom, za ktorým stojí Pedro Falé a ktorý sa týkal zadných dvierok na vzdialenú správu, predinštalovaných v TV boxoch s Androidom. Jedny z týchto dvierok používali doménu, ktorej platnosť vypršala. Tím TRACE firmy Bitsight ju zaregistroval a začal dostávať dáta zo zariadení, ktoré sa k nej stále pripájali. Zvláštne bolo, že mnohé sa hlásili ako telefóny značiek Xiaomi, Samsung, Huawei, Vivo a ďalších. V skutočnosti išlo o TV boxy, ktoré sa vydávali za telefóny.

## Čo Fuyao robí

Podľa Bitsightu Fuyao kombinuje predinštalované aplikácie pre Android, falšované identity zariadení, webové stránky vytvorené umelou inteligenciou a rezidenčné proxy služby, aby bez vedomia majiteľov zarábal na reklame. Zariadenia prepínajú medzi dvoma režimami. Keď nie je pripojený kábel HDMI a nikto nepozerá, robia reklamný podvod, načítavajú weby a klikajú na reklamy. Keď je kábel pripojený, fungujú ako rezidenčné SOCKS5 proxy a cez domáce pripojenie posielajú prevádzku iných ľudí. Počas jedného dňa vykazoval obe činnosti aspoň každý šiesty box, počas týždňa každý štvrtý.

Na hľadanie reklám a klikanie softvér využíva služby prístupnosti Androidu, model počítačového videnia YOLO a rozpoznávanie textu (OCR). Bitsight našiel aj nepoužívaný kód na volanie modelu GPT-4o od OpenAI cez Azure, ktorý však podľa všetkého nebol zapojený.

## Postavené v Blockly

Najneobvyklejším detailom je spôsob, akým sa logika podvodu píše. Prevádzkovatelia používajú Blockly, programovací nástroj typu ťahaj a pusť, ktorý Google vytvoril na výučbu programovania pre deti. Kroky skladajú vizuálne, exportujú ich ako JavaScript a nahrávajú do cloudového úložiska, odkiaľ si ich zariadenia sťahujú. Bitsight počas dvoch behov zachytil asi 166 podvodných modulov, napríklad na otváranie prehliadača, mazanie kariet a vyrovnávacej pamäte, navigáciu, hľadanie reklám a odosielanie telemetrie. Komentár v kóde, ktorý Bitsight preložil, hovorí, že na tvorbu šablón stačí len niekoľko zručných vývojárov, čo výrazne znižuje prevádzkové náklady.

## Rozsah

Prevádzkovatelia ponúkali sieť viac ako 120 000 zariadení pod názvom „AI digitálni ľudia“. Sinkhole server firmy Bitsight zaznamenal za 24 hodín asi 38 000 unikátnych MAC adries, to však nie je presný počet infikovaných boxov, pretože falšované identity sa môžu meniť. Bitsight odhaduje zárobok 1 až 1,25 dolára na zariadenie za deň. Účty vydavateľov na výber výplat boli prepojené so schránkovými firmami v Hongkongu a Singapure a s účtami Google AdSense a Taboola.

## Prečo je to dôležité

Na lacných TV boxoch s Androidom bez značky sa už opakovane našiel malvér alebo zadné dvierka nainštalované z výroby. Kupujúci ľahko nevidí, čo zariadenie robí na pozadí. Bezpečnostní experti zvyčajne odporúčajú kupovať streamovacie zariadenia známych značiek s certifikáciou Google Play Protect.

Písali o tom aj [The Hacker News](https://thehackernews.com/2026/07/cheap-android-tv-boxes-pose-as-phones.html).

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/07/31/fuyao-ad-fraud-botnet-android-tv-boxes/), 31. júla 2026
