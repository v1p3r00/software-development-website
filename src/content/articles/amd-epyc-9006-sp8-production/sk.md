---
title: "AMD spustilo plnú výrobu serverových procesorov EPYC 9006 SP8 s až 128 jadrami Zen 6"
description: "AMD už vyrába procesory EPYC 9006 pre päticu SP8. Servery partnerov prídu v prvej polovici roka 2027, cenník procesorov začína na 700 dolároch."
cover: "/images/library/lib-hw-cpu-2/cover.webp"
coverAlt: "Procesorový modul s rozvádzačom tepla"
coverCredit: "Foto: Thomas Schanz / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:HP-HP9000-PARISC-PA8000-CPU_005.jpg"
tags: [it-správy, hardware, servers]
date: 2026-12-23 07:16
image: /articles/amd-epyc-9006-sp8-production/share-sk.jpg
---

Procesory AMD EPYC 9006 pre päticu SP8 sú v plnej výrobe. Firma to potvrdila v blogu, o ktorom 21. decembra informoval web Wccftech. Čipy majú až 128 jadier Zen 6 a sú určené pre bežné firemné servery a edge systémy. Servery od partnerov AMD majú prísť v prvej polovici roka 2027.

## Čím sa SP8 líši od SP7

Rad EPYC 9006 s kódovým názvom Venice bol predstavený v júli 2026 a používa dve pätice. SP7 je pre najväčšie systémy a ponúka až 256 jadier, 16 pamäťových kanálov a procesory so spotrebou do 600 W. SP8 je menšia platforma:

- až 128 jadier a 256 vlákien
- osem pamäťových kanálov DDR5
- spotreba od 130 do 400 W
- najviac 128 liniek PCIe Gen 6 v serveri s jedným procesorom a najviac 192 s dvoma

Vyrábajú sa dva typy čipov. Verzia s kompaktnými jadrami Zen 6c má až 128 jadier. Verzia s klasickými jadrami Zen 6 ich má najviac 96.

Priepustnosť pamäte dosahuje 512 GB/s s bežnými modulmi RDIMM a 819 GB/s s rýchlejšími modulmi MRDIMM. Je to približne polovica toho, čo ponúka SP7.

## Čo tvrdí AMD

Server s dvoma procesormi EPYC 9746 má podľa odhadu AMD až o 50 % vyšší výkon na dolár ceny servera než server s dvoma čipmi Intel Xeon 6980P. Nezávislý test tento odhad zatiaľ nepotvrdil.

Firma odporúča aj nahradiť dvojprocesorové servery jednoprocesorovými. Môžu tak klesnúť poplatky za softvér, ktorý sa licencuje podľa počtu procesorov, aj výdavky na elektrinu, chladenie a údržbu.

## Ceny a modely

Cenník AMD zverejnil v septembri StorageReview. Obsahuje 22 modelov SP8 a ceny za kus platia pri objednávke 1 000 kusov:

- EPYC 9016 s 8 jadrami: 700 dolárov
- EPYC 9116 so 16 jadrami: 1 200 dolárov
- EPYC 9356P s 32 jadrami pre jednoprocesorové servery: 2 795 dolárov
- EPYC 9536P so 64 jadrami pre jednoprocesorové servery: 6 595 dolárov
- EPYC 9746 so 128 jadrami: 11 679 dolárov

Modely s písmenom P fungujú iba v serveroch s jedným procesorom a sú lacnejšie než porovnateľné verzie bez neho. EPYC 9356 s 32 jadrami stojí 3 789 dolárov, teda takmer o 1 000 dolárov viac než 9356P. AMD uvádza, že cenník sa ešte môže zmeniť.

## Čo bude nasledovať

Giga Computing podľa StorageReview očakáva svoje systémy SP8 v marci 2027. AMD chce budúci rok začať vyrábať aj ďalšie dve verzie EPYC. Prvou je 9006X s prídavnou pamäťou 3D V-Cache, druhou 9006 LP s kódovým názvom Verano.

## Čo to znamená pre vašu firmu

Ak plánujete v roku 2027 kúpiť server a súčasný ešte vydrží, opýtajte sa dodávateľa, kedy budú modely s SP8 dostupné a koľko bude stáť celá zostava. Procesor je len časťou účtu. Pamäte za posledný rok a pol výrazne zdraželi, preto si vyžiadajte cenu kompletnej konfigurácie.

Overte si aj to, ako sa licencuje váš softvér. Niektoré produkty sa platia podľa procesorov, iné podľa jadier. Pri licenciách na jadro môže 128-jadrový čip stáť na softvéri viac, než ušetrí na hardvéri. Mnohým menším firmám stačí model so 16 až 32 jadrami.

Zdroje: [Wccftech](https://wccftech.com/amd-epyc-9006-sp8-server-cpus-enter-full-production-128-zen-6-cores-mainstream/), [StorageReview](https://www.storagereview.com/news/amd-posts-the-full-epyc-9006-sku-list-31-venice-parts-from-700-to-14904-across-sp7-and-sp8)
