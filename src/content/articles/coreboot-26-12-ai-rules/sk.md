---
title: "coreboot 26.12 podporuje nové dosky AMD EPYC a zakazuje uvádzať AI v popisoch zmien"
description: "Otvorený firmvér pozná 33 nových dosiek a počítačov. Kód napísaný s AI sa už neoznačuje a za zmenu zodpovedá ten, kto ju podpíše."
cover: "/images/library/lib-hw-motherboard/cover.webp"
coverAlt: "Detail základnej dosky počítača"
coverCredit: "Foto: Lenharth Systems / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Computer_Motherboard_Closeup.jpg"
tags: [it-správy, linux, firmware]
date: 2026-12-26 07:08
image: /articles/coreboot-26-12-ai-rules/share-sk.jpg
---

Projekt coreboot vydal 24. decembra verziu 26.12 svojho firmvéru s otvoreným zdrojovým kódom. Funguje na ďalších serverových doskách pre AMD EPYC, po prvý raz podporuje serverové procesory Ampere Altra a mení pravidlá pre príspevky vytvorené s pomocou AI.

Firmvér je prvý softvér, ktorý sa spustí po zapnutí počítača. Pripraví pamäť a ďalší hardvér a potom spustí operačný systém. coreboot je otvorená alternatíva k uzavretému firmvéru BIOS alebo UEFI, ktorý dodáva väčšina výrobcov.

## Nové pravidlá pre AI

Projekt uvádza, že spresnil pravidlá pre príspevky vytvorené s pomocou umelej inteligencie. Menia sa tri veci:

- Popisy zmien nesmú obsahovať riadky, ktoré uvádzajú nástroj, agenta, model alebo dodávateľa AI. Upozorní na ne automatická kontrola.
- Zrušila sa povinnosť označovať takéto zmeny štítkom `AI-generated`. Za zmenu zodpovedá autor, ktorý ju podpíše.
- Agent AI môže na jednotlivé pripomienky recenzentov odpovedať „Done“ alebo „Ack“, ale až keď vývojár každú z nich potvrdí. Všetky ostatné odpovede musia písať ľudia.

O používaní AI chce projekt diskutovať ďalej, pravidlá sa teda ešte môžu zmeniť.

## Servery: EPYC a Ampere

Podpora procesorov AMD EPYC Turin sa rozšírila na systémy s viacerými päticami. coreboot beží na bežne predávanej doske ASRock Rack TURIND8UD a na dvoch referenčných doskách AMD, jednopäticovej Purico a dvojpäticovej Titanite.

Ampere Altra a Altra Max sú serverové procesory ARM a prvou podporovanou doskou je ADLINK Alva. Nejde o nové čipy, podľa Phoronixu prišli na trh pred šiestimi rokmi. Funkčný obraz potrebuje aj vlastnú súčasť firmvéru od Ampere, nastavenia dosky a dôveryhodný podpisový kľúč. Bez nich zostavenie upozorní, že sa obraz nespustí.

## Notebooky a staršie počítače

Phoronix uvádza 33 novo podporovaných dosiek a počítačov. Patrí medzi ne Framework Laptop 13 s procesormi Intel 11. a 12. generácie, Star Labs StarBook Mk VIII, viacero dosiek pre Google Chromebooky a staršie stroje ako Lenovo ThinkPad T61 a T560 či Dell Precision M4800.

Opravy sa týkajú aj Windows, napríklad spracovania signálov zo vstavaného radiča na niektorých doskách. V oblasti bezpečnosti pokračovala kontrola kódu, ktorý spracúva externé dáta, vrátane asi pätnástich opráv v jedinom nástroji. Pri trinástich rodinách čipov Intel sa štart počítača zastaví, ak zlyhá dôležitý krok nastavenia procesora.

## Projekt v číslach

Medzi verziami 26.09 a 26.12 pribudlo 1 137 zmien od 116 autorov, z toho 28 nových. Za celý rok 2026 to bolo viac než 4 000 zmien od vyše 200 ľudí. Ďalšia verzia 27.03 je naplánovaná na polovicu marca 2027.

## Čo to znamená pre vašu firmu

Ak chcete kúpiť server alebo notebook s otvoreným firmvérom, overte si, či je v zozname presne váš model. Po vlastnoručnej výmene firmvéru sa počítač nemusí spustiť. Na stroji, ktorý potrebujete na prácu, to neskúšajte bez zálohy a možnosti vrátiť pôvodný firmvér.

Pravidlá pre AI sú užitočné aj pre softvérové tímy. Princíp je jednoduchý: za kód zodpovedá ten, kto ho odovzdá, bez ohľadu na použitý nástroj. Ak vaša firma takéto písomné pravidlo ešte nemá, znenie od corebootu je stručný príklad, z ktorého sa dá vychádzať.

Zdroje: [coreboot](https://blogs.coreboot.org/blog/2026/12/24/announcing-coreboot-26-12/), [Phoronix](https://www.phoronix.com/news/Coreboot-26.12-Released)
