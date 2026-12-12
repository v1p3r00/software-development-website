---
title: "Zen 6 s jednou paticou: Phoronix porovnal EPYC 9996 a 9686F s dvojpaticovými servermi Turin a Xeon"
description: "Phoronix testoval 256-jadrový AMD EPYC 9996 a 96-jadrový EPYC 9686F v serveroch s jednou paticou proti dvojpaticovým systémom EPYC Turin a Intel Xeon 6980P."
cover: "/images/library/lib-hw-cpu/cover.webp"
coverAlt: "Zbierka historických procesorov"
coverCredit: "Foto: Martijn Boer / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Collection_of_historical_CPUs.jpg"
tags: [it-správy, hardvér, amd, epyc]
date: 2026-12-12 07:07
image: /articles/amd-epyc-venice-1p-benchmarks/share-sk.jpg
---

Phoronix zmeral, koľko výkonu si server zachová, keď je len v jednej z dvoch patíc procesor AMD novej generácie Zen 6. V teste zverejnenom vo štvrtok 10. decembra bežali 256-jadrový EPYC 9996 a 96-jadrový EPYC 9686F v konfigurácii s jednou paticou (1P) a porovnali sa s dvojpaticovými (2P) servermi predchádzajúcej generácie AMD EPYC Turin a Intel Xeon Granite Rapids.

Test vyšiel mesiac po tom, ako AMD oznámil dostupnosť série EPYC 9006 pre platformu SP7. Ide o prvé produkty generácie "Venice" postavenej na jadrách Zen 6 a Zen 6C.

## Prečo jedna patica

Podľa Michaela Larabela, šéfredaktora Phoronixu, čitatelia žiadali výsledky s jednou paticou hlavne pre náklady. Druhá patica neznamená len druhý procesor, ale aj až 16 ďalších pamäťových modulov DDR5 RDIMM alebo MRDIMM, keďže každá patica Venice obsluhuje 16 pamäťových kanálov. Pri dnešných cenách pamätí podľa článku jeden 64 GB modul MRDIMM-8800 "môže stáť okolo 3 700 dolárov" (can go for around $3.7k USD).

Ani procesory nie sú lacné. Podľa Tom's Hardware je oficiálna cena EPYC 9996 14 904 dolárov, čo z neho robí doteraz najdrahší EPYC. Hardware Busters upozornil, že je to len o málo viac ako 14 813 dolárov za 192-jadrový Turin EPYC 9965, vlajkovú loď predchádzajúcej generácie. Podľa Tom's Hardware prináša Zen 6 až 1 024 MB vyrovnávacej pamäte L3 a 16-kanálovú pamäť a StorageReview označuje Venice za prvý serverový procesor s PCIe Gen 6.

## Ako test prebiehal

Merania 1P bežali na rovnakej platforme ako predchádzajúci dvojpaticový test Venice od Phoronixu, s prázdnou druhou paticou a šestnástimi modulmi MRDIMM-12800. Softvér tvorilo Ubuntu 26.10 s jadrom Linux 7.3.

EPYC 9996 využíva 256 hustých jadier Zen 6C. EPYC 9686F je model optimalizovaný na frekvenciu s 96 plnými jadrami Zen 6, ktoré dosahujú až 5,3 GHz. Porovnávacie údaje pre dvojpaticové EPYC 9965, EPYC 9755, EPYC 9575F a Intel Xeon 6980P pochádzajú z predchádzajúceho článku Phoronixu. Nové merania Turin ani Granite Rapids s jednou paticou pre tento test nevznikli.

## Výsledky a spotreba

V geometrickom priemere všetkých testov zostal najrýchlejšou konfiguráciou dvojpaticový EPYC 9996. Podľa Larabela relatívny výkon systémov 1P zodpovedal očakávaniam. Zmyslom porovnania je ukázať, kam sa jeden procesor Venice zaradí oproti kompletným dvojpaticovým serverom predchádzajúcej generácie, a samotné porovnanie Larabel označuje za zaujímavé.

Spotreba zostala v rámci špecifikácií AMD. Počas meraní dosiahol EPYC 9686F maximum 561 wattov a EPYC 9996 600 wattov, ani jeden neprekročil svoj menovitý TDP. Rodina EPYC 9006 SP7 má TDP najviac 600 W.

Podľa Larabelovho záveru ponúka systém s jednou paticou a šestnástimi modulmi MRDIMM-12800 stále veľa výkonu pre zákazníkov, ktorých rozpočet alebo kapacita napájania nestačí na dvojpaticový systém Venice.

## Čo to znamená pre vašu firmu

Pre firmy, ktoré plánujú nákup serverov na rok 2027, výsledok podporuje jednoduchý výpočet. Server Venice s jednou paticou potrebuje polovicu pamäťových modulov a o jeden procesor menej ako dvojpaticová zostava a údaje Phoronixu ukazujú, kde stojí oproti starším dvojpaticovým strojom Turin a Xeon 6980P. Ak 64 GB modul MRDIMM-8800 stojí okolo 3 700 dolárov, šestnásť modulov menej predstavuje približne 59 000 dolárov, teda zhruba štvornásobok cenníkovej ceny EPYC 9996. Daňou je nižšia kapacita a priepustnosť pamäte na jeden stroj, takže pre veľké databázy bežiace v pamäti a najnáročnejšie AI úlohy zostáva silnejšou voľbou konfigurácia 2P.

TechRadar tiež uvádza, že hoci sa Venice na SP7 už dodáva, veľká časť kompletnej serverovej ponuky Zen 6 príde až v roku 2027, takže dostupnosť konkrétnych modelov môže rozhodnutie ovplyvniť rovnako ako výsledky testov.

Zdroj: [Phoronix](https://www.phoronix.com/review/amd-epyc-venice-1p), [Tom's Hardware](https://www.tomshardware.com/pc-components/cpus/amd-drops-an-epyc-usd15-000-256-core-bomb-epyc-9006-zen-6-venice-cpus-get-full-spec-and-pricing-treatment-from-usd700-up-to-usd14-904), [Hardware Busters](https://hwbusters.com/news/amds-epyc-9006-pricing-puts-256-zen-6-cores-at-14904-barely-more-than-turins-192/), [Tom's Hardware (specs)](https://www.tomshardware.com/pc-components/cpus/amds-256-core-epyc-9996-venice-claims-up-to-a-3-4x-jump-over-intel-xeon-competition-20-percent-over-nvidia-vera-zen-6-comes-with-up-to-1024mb-of-l3-16-channel-memory-and-5ghz-clock-speeds), [StorageReview](https://www.storagereview.com/news/amd-6th-gen-epyc-venice-256-cores-1-6tb-s-and-the-first-pcie-gen-6-server-cpu), [TechRadar (availability)](https://techradar.com/pro/amds-venice-is-the-first-2nm-x86-server-chip-but-the-stack-doesnt-fully-ship-until-2027)
