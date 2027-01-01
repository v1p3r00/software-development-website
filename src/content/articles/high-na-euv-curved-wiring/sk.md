---
title: "Samsung, imec a ASML vytvorili zakrivené vodiče v čipe jedinou expozíciou High-NA EUV"
description: "Vodiče sa opakujú každých 18 nanometrov. Návrhová štúdia imec odhaduje o 2,5 percenta vyššiu frekvenciu, na hotovom čipe ju zatiaľ nikto nenameral."
cover: "/images/library/lib-hw-wafer/cover.webp"
coverAlt: "Kremíkový wafer s dúhovými odleskami"
coverCredit: "Foto: Enrique Jiménez / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Silicon_Wafer_20190210.jpg"
tags: [it-správy, hardware]
date: 2027-01-01 07:13
image: /articles/high-na-euv-curved-wiring/share-sk.jpg
---

Výskumné centrum imec, Samsung Electronics a ASML vytvorili zakrivené kovové vodiče pre čipy jedinou expozíciou na stroji High-NA EUV. Línie sa opakujú každých 18 nanometrov. Partneri výsledok oznámili 14. decembra 2026 na čipovej konferencii IEDM a Tom's Hardware ho 31. decembra podrobnejšie rozobral.

Súvisiaca návrhová štúdia imec odhaduje, že blok procesora s takýmito vodičmi by mohol bežať asi o 2,5 percenta rýchlejšie. Číslo pochádza zo simulácie návrhu a na hotovom čipe ho nikto nezmeral.

## Prečo zakrivenie pomáha

Tranzistory v čipe spája viac než tucet vrstiev kovových vodičov. V najmodernejších čipoch tvoria najnižšie vrstvy takmer výlučne rovné rovnobežné línie, pretože tie sa v takých malých rozmeroch tlačia najľahšie. Ak sa signál potrebuje dostať nabok do susednej dráhy, musí vystúpiť do inej vrstvy a vrátiť sa. Každé takéto zvislé prepojenie, odborne via, pridáva odpor a zaberá miesto.

Zakrivený vodič jednoducho zahne tam, kam treba. Štúdia imec porovnala zakrivené a rovné usporiadanie v najnižšej kovovej vrstve a zistila tieto rozdiely:

- **O 11 percent viac voľného miesta** v ďalšej vrstve na prepojenie blokov obvodu.
- **O 9 percent menej kovu** vo vrstvách 3 až 13.
- **O 13 percent menej prepojení via** medzi vrstvami 2 a 12.
- **Približne o 3 percentá nižší** odpor a kapacita, uvádza Tom's Hardware.

Pri nižšom odpore a kapacite sa signál šíri rýchlejšie a odtiaľ pochádza odhad 2,5 percenta. Testovacím návrhom bol Arm Cortex-M0, veľmi malé jadro procesora, na procese imec A10 z triedy 1 nm.

## Čo prináša High-NA

Stroje EUV kreslia vzory čipov extrémnym ultrafialovým svetlom. Na svete ich vyrába iba holandská firma ASML. NA je skratka pre numerickú apertúru, ktorá vyjadruje, koľko svetla optika zachytí. Dnešné stroje EUV majú hodnotu 0,33, High-NA ju zvyšuje na 0,55 a zvládne jemnejšie detaily.

Bez nej musia výrobcovia hustú vrstvu často rozdeliť na viac expozícií a presne ich zarovnať. Jediná expozícia znamená menej krokov a menej príležitostí na chybu. Stroje sú však veľmi drahé, preto chcú výrobcovia čipov dôkaz, že sa ušetrené kroky oplatia.

## Elektrický test

Tím pripravil aj testovacie línie z ruténia, kovu, ktorý sa na veľmi úzke vodiče hodí lepšie než meď. Podľa partnerov merania ukázali línie bez prerušení a skratov a ide o prvú elektricky funkčnú ukážku pri takejto hustote. Tom's Hardware dopĺňa, že línie mali dĺžku 100 mikrometrov a že podiel dobrých výsledkov sa na rôznych miestach kremíkovej dosky líšil.

Nepresvedčilo to každého. Analytický účet lithos_graphein na sieti X upozornil na miesta, ktoré na zverejnenej snímke z mikroskopu vyzerajú ako dva skraty a jedno prerušenie. Podľa iného pozorovateľa sú konce línií o 5 až 7 nanometrov kratšie, než mali byť. Ide o výklad jedinej snímky, ktorý elektrické výsledky nevyvracia.

## Kedy by mohol vzniknúť výrobok

Ide o výskum a žiadny výrobok nebol ohlásený. Nie je jasné, či postup dosiahne výťažnosť potrebnú na sériovú výrobu. Od funkčnej testovacej štruktúry je ďaleko k procesoru s miliardami tranzistorov, v ktorom sa musí podariť každá vrstva.

Prispôsobiť sa musí aj návrhový softvér. Nástroje a pravidlá sa roky opierajú o rovné línie a kontrola zakrivených tvarov vyžaduje viac výpočtov. Výsledok zatiaľ výrobcom čipov hovorí, že zakrivené vodiče tejto veľkosti sa dajú vytvoriť v jednom kroku.

## Čo to znamená pre vás

Na telefónoch a notebookoch, ktoré si kúpite v roku 2027, sa nič nemení. Zlepšenie o 2 alebo 3 percentá znie málo, no nová generácia čipov sa skladá z mnohých takýchto krokov. Spolu rozhodujú o tom, aké rýchle je zariadenie a ako dlho vydrží na batériu.

Zdroj: [imec](https://www.imec-int.com/en/press/samsung-imec-and-asml-demonstrate-high-na-euv-single-patterning-curvilinear-metal-layouts), [Tom's Hardware](https://www.tomshardware.com/tech-industry/semiconductors/high-na-euv-unlocks-curved-chip-interconnects-that-improve-chip-frequencies-early-imec-design-study-demonstrates-2-5-percent-frequency-gain-on-1nm-class-process)
