---
title: "Robotická medúza na solárny pohon pláva sama"
description: "Robot Roberta Skinnera ukladá energiu do kondenzátorov a vačkou poháňaným ramenom sa tlačí nahor."
cover: "/images/library/lib-maker-solder/cover.webp"
coverAlt: "Elektronický pracovný stôl so spájkovacou stanicou"
coverCredit: "Foto: Windell Oskay from Sunnyvale, CA, USA / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Soldering_workbench.jpg"
tags: [it-správy, maker, elektronika]
date: 2026-11-28 15:15
---

Robert Skinner postavil robotickú medúzu, ktorá pláva len na solárnu energiu: energiu ukladá do kondenzátorov a uvoľňuje ju v krátkych pohyboch. O projekte informoval Hackaday 28. novembra 2026 v článku s podpisom Zoe Skyforest, na základe Skinnerovho videa o stavbe.

## Problém s energiou

Pre robota, ktorý má fungovať bez nabíjačky, sú malé solárne panely jasnou voľbou, dávajú však málo energie, najmä pod vodou. Podľa Hackaday sa na ne nedá spoliehať pri výrobe väčšieho množstva energie a nestačia na nepretržitý chod žiadneho väčšieho motora. Skinnerovo riešenie je jednoduché: motor nebeží nepretržite.

## Ako to funguje

Panely sú pod vodou vo vodotesnom puzdre. Obvod ukladá ich výkon do batérie kondenzátorov. Keď náboj dosiahne potrebnú úroveň, mikrokontrolér zapne prevodový pohon. Ten otáča vačkou, ktorá tlačí silikónové ramená robota smerom von. Po úplnom roztiahnutí sa ramená vrátia späť, odtlačia vodu a posunú robota nahor. Potom sa cyklus opakuje, keď sa kondenzátory znova nabijú.

Princíp nabitia a vybitia je v nízkoenergetickej robotike bežný. Slabý zdroj tak môže poháňať motor, ktorý by priamo nikdy neutiahol, za cenu toho, že sa robot hýbe len občas. Pri medúze, ktorá sa prirodzene pohybuje v pulzoch, tento kompromis sedí.

## Čo chýba

Článok na Hackaday neuvádza rozmery, rýchlosť, výkon panelov ani hodnoty kondenzátorov a chýba aj štúdia či zoznam súčiastok. Podrobnosti sú len v [Skinnerovom videu na YouTube](https://www.youtube.com/watch?v=35T9oz1o83g). Čitatelia v diskusii otvorili praktické otázky, napríklad ako riasy a usadeniny na paneloch časom znížia výkon, a navrhli úplne uzavreté silikónové telo alebo jednoduché obvody v štýle BEAM.

## Súvislosti

Robotické medúzy sú opakovanou výskumnou témou, pretože mäkké a pomalé plavce rušia morský život menej ako vrtule. Hackaday už predtým predstavil iné návrhy, vrátane projektu z roku 2024. Skinnerova verzia je hobby stavba, no samostatné pulzy sú jedným z najjednoduchších spôsobov, ako udržať takého robota v pohybe bez výmeny batérie.

Zdroj: [Hackaday](https://hackaday.com/2026/11/28/robot-jellyfish-swims-on-solar-power/), 28. novembra 2026
