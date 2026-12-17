---
title: "Hygon predstavil AI akcelerátor DCU-4G s 290 miliardami tranzistorov"
description: "Čínsky Hygon tvrdí, že nový DCU-4G dosahuje až 70 % výkonu Nvidia GB300. Nvidia si však vo výkone na watt pri FP4 drží 6,49-násobný náskok."
cover: "/images/library/lib-hw-wafer/cover.webp"
coverAlt: "Kremíkový wafer s dúhovými odleskami"
coverCredit: "Foto: Enrique Jiménez / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Silicon_Wafer_20190210.jpg"
tags: [it-správy, hardvér, čipy]
date: 2026-12-17 07:33
image: /articles/hygon-dcu-4g-ai-accelerator/share-sk.jpg
---

Čínsky výrobca čipov Hygon predstavil nový AI akcelerátor DCU-4G s 290 miliardami tranzistorov. Firma ho ukázala 15. decembra na svojej konferencii HAIC 2026 v Pekingu spolu so systémami typu supernode, ktoré sú na ňom postavené. Podľa Tom's Hardware Hygon tvrdí, že DCU-4G dosahuje až 70 % výkonu Nvidia GB300. Tento výkon však niečo stojí: podľa porovnania Tom's Hardware má Nvidia pri operáciách FP4 6,49-krát vyšší výkon na watt.

## Veľký čip s vysokou spotrebou

S 290 miliardami tranzistorov je DCU-4G väčší ako GPU Nvidia Blackwell Ultra GB300, ktorý má na dvoch čipoch spolu 208 miliárd tranzistorov. Viac tranzistorov však neprinieslo vyššiu rýchlosť. Podľa údajov samotného Hygonu čip dosahuje najviac 70 % výkonu GB300 a rozdiel v efektivite pri FP4, teda formáte s nízkou presnosťou používanom na rýchlu AI inferenciu, je oveľa väčší ako rozdiel v hrubom výkone.

Čínske dátové centrá tento kompromis poznajú. Keďže americké exportné obmedzenia sťažujú prístup k najpokročilejšej výrobe, čínski výrobcovia často obetujú efektivitu, aby dosiahli použiteľný výkon. Hygon nezverejnil, kto DCU-4G vyrába ani či sa vyrába v Číne alebo v zahraničí.

DCU od Hygonu, teda deep computing units, sú akcelerátory určené na AI a hlboké učenie. Firma je známa aj serverovými procesormi kompatibilnými s x86 a v júli spustila rad vstavaných procesorov pre priemyselnú automatizáciu.

## Supernody a dodávateľský reťazec

Pred uvedením TrendForce s odvolaním na South China Morning Post a Cailian Press informoval, že Hygon ukáže kompletné klastre typu supernode s čipmi DCU-4G. Podľa týchto správ majú celkovým výkonom konkurovať medzinárodným vlajkovým systémom. Spájanie veľkého počtu čipov je hlavný spôsob, akým sa čínski výrobcovia pri exportných obmedzeniach snažia dobehnúť Nvidiu.

Analytici sa pýtali, ako môžu prísnejšie americké pravidlá zasiahnuť výrobné dodávky pre Hygon. Firma 25. novembra uistila investorov, že jej dodávateľský reťazec je stabilný a vývoj ďalšej generácie CPU a DCU ide podľa plánu.

Čínska výrobná kapacita je napätá. Podľa TrendForce dosiahlo využitie kapacít SMIC v treťom štvrťroku 97,3 % a spoluriaditeľ Zhao Haijun varuje, že dodávky waferov môžu zostať obmedzené aj v roku 2027. Pohybujú sa aj ďalší čínski výrobcovia: Moore Threads chystá nové GPU do konca roka, T-Head od Alibaby plánuje sériovú výrobu Zhenwu V900 v prvom štvrťroku 2027 a Biren dodal zákazníkom na testovanie čip BR20X.

## Čo to znamená pre vašu firmu

- Čínski poskytovatelia cloudu stavajú AI kapacitu na domácich čipoch. Ak používate AI služby prevádzkované v Číne, počítajte s vyššími nákladmi na energiu na úlohu než pri klastroch s Nvidiou.
- Pre celkové náklady je výkon na watt dôležitejší ako špičkové čísla. Rozdiel 6,49-krát znamená pre rovnakú prácu oveľa vyššie rozpočty na elektrinu a chladenie.
- Exportné obmedzenia tlačia Čínu k vlastnému hardvéru. Softvér, ktorý má bežať na oboch trhoch, môže potrebovať podporu viacerých akceleračných platforiem.

Zdroj: [Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/hygon-unveils-290-billion-transistor-ai-accelerator-claims-up-to-70-percent-of-the-performance-of-gb300-at-the-cost-of-efficiency-nvidia-retains-6-49x-performance-per-watt-lead-in-fp4-operations), [TrendForce](https://www.trendforce.com/news/2026/12/10/news-hygon-reportedly-readies-dcu-4g-gpu-supernodes-for-december-performance-said-to-match-global-flagships/)
