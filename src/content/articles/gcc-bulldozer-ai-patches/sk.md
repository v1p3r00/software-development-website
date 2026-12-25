---
title: "Opravy GCC nájdené s pomocou AI zrýchlili staré čipy AMD FX v úzkych testoch až 6,5-krát"
description: "Štyri navrhnuté opravy prekladača riešia zlé ladenie pre procesory Piledriver a Excavator. Zrýchlenie platí pre vybrané cykly, nie pre celý počítač."
cover: "/images/library/lib-hw-cpu-2/cover.webp"
coverAlt: "Procesorový modul s rozvádzačom tepla"
coverCredit: "Foto: Thomas Schanz / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:HP-HP9000-PARISC-PA8000-CPU_005.jpg"
tags: [it-správy, linux, compilers]
date: 2026-12-25 07:14
image: /articles/gcc-bulldozer-ai-patches/share-sk.jpg
---

Viac ako desať rokov po uvedení procesorov AMD z rodiny Bulldozer sa našiel spôsob, ako pre ne vytvárať rýchlejší kód. Laurent Wandrebeck posiela 23. decembra do projektu GNU Compiler Collection (GCC) štyri opravy, ktoré vznikli pri prehľadávaní kódu prekladača s pomocou AI asistenta. Najlepším výsledkom je 6,5-násobné zrýchlenie v jednom testovacom cykle.

## Merané na domácich strojoch

Wandrebeck má doma počítače AMD tejto generácie a opravy meria na dvoch z nich, na FX-8370E s architektúrou Piledriver a A10-8770E s architektúrou Excavator. Príspevok v konferencii AI asistenta nemenuje. Uvádza však, že každá zmena bola zmeraná na skutočnom hardvéri a návrhy bez merateľného prínosu vypadli.

Opravy nepridávajú nové inštrukcie procesora. Bránia tomu, aby GCC vyberal existujúce inštrukcie, ktoré tieto čipy spracúvajú pomaly.

## Čo robia štyri opravy

- **Zarovnané 256-bitové zápisy (Piledriver):** veľký zápis do pamäte sa rozdelí na dva menšie. Cykly so zápismi bežali 3,1 až 5,4-krát rýchlejšie.
- **Maskované zápisy (Piledriver):** GCC nevektorizuje cykly, ktoré by potrebovali túto pomalú inštrukciu. Jeden test bežal 6,5-krát rýchlejšie.
- **Operácie s plávajúcou čiarkou (rodina Bulldozer):** lepšie paralelné využitie vektorových výpočtov zrýchlilo redukcie až 2,2-krát.
- **Inštrukcie gather (Excavator):** na vektorizáciu sa už nepoužijú. V sade 38 testov bol kód pri nastavení -O2 rýchlejší 1,47-krát a pri -O3 1,93 až 2-krát.

## Počítač ako celok nezrýchli

Čísla pochádzajú z vlastných testov autora opráv a týkajú sa vybraných cyklov. Wccftech zdôrazňuje, že nejde o celkový nárast výkonu a používatelia nemajú čakať citeľne rýchlejší systém. Úžitok navyše majú len programy preložené s ladením práve pre tieto procesory.

Iných počítačov sa zmena netýka. Kód vytvorený pre ostatné procesory zostáva podľa príspevku rovnaký. Séria prešla regresnými testami na strojoch Intel Xeon a AMD EPYC bez nových chýb.

## Čo bude ďalej

Séria je už vo štvrtej verzii, upravenej po pripomienkach zo systému Sashiko, ktorý posudzuje opravy pre GCC. Schválená ešte nie je. Phoronix necháva otvorené, či sa stihne dostať do GCC 17.1, ktoré sa čaká na jar. Toto vydanie prinesie aj [podporu budúcich procesorov Intel](/sk/articles/gcc-17-avx10-3-razor-lake/).

## Čo to znamená pre vás

Ak ešte používate FX alebo podobný čip AMD a inštalujete hotové programy, pravdepodobne nič nespozorujete. Opravy sú zaujímavé najmä pre ľudí, ktorí si programy pre tento hardvér prekladajú sami, napríklad na domácom serveri. Ukazujú aj praktické využitie AI asistentov: hľadanie slabých miest v starom kóde, na ktorý sa málokto pozerá, pričom každý návrh overí meraním človek.

Zdroje: [Phoronix](https://www.phoronix.com/news/AMD-Bulldozer-AI-GCC-Patches), [Konferencia GCC](https://gcc.gnu.org/pipermail/gcc-patches/2026-December/746177.html), [Wccftech](https://wccftech.com/amd-piledriver-cpus-like-the-fx-8370e-gain-up-to-6-5x-in-specific-tests-with-proposed-gcc-patches/)
