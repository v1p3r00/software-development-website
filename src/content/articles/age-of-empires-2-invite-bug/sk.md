---
title: "Microsoft opravil chybu v Age of Empires II, cez ktorú sa dal ovládnuť počítač pozvánkou"
description: "Škodlivá pozvánka do hry mohla útočníkovi dať kontrolu nad počítačom."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Pracovné stoly v súťažnej zóne hackerskej konferencie"
coverCredit: "Foto: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-správy, bezpečnosť, zraniteľnosti, hry]
date: 2026-07-15 22:15
---

Microsoft opravil vážnu bezpečnostnú chybu v hre Age of Empires II: Definitive Edition, prepracovanej verzii strategickej hry z roku 1999. Cez chybu s označením CVE-2026-50663 bolo možné prevziať kontrolu nad počítačom hráča pomocou škodlivej lobby pre hru viacerých hráčov, informoval 15. júla 2026 TechCrunch. Oprava prišla s júlovými aktualizáciami Patch Tuesday.

## Ako útok fungoval

Microsoft chybu zaraďuje medzi zraniteľnosti umožňujúce vzdialené spustenie kódu so skóre CVSS 8,8 z 10. Za objavom stojí Rick de Jager. Video na X útok predvádza a v jednej vete ho zhŕňa: stačí vstúpiť do lobby útočnej strany, prijať (aj automaticky) vlastný obsah a nasleduje vzdialené spustenie kódu.

https://x.com/rdjgr/status/2077331427549421918

V praxi stačilo, aby sa obeť pripojila do lobby vytvorenej útočnou stranou a prijala stiahnutie vlastného obsahu, ktoré hra ponúkne a ktoré môže prebehnúť aj automaticky. Podľa bezpečnostnej firmy Rapid7 úspešné zneužitie umožňuje umiestniť škodlivé súbory na nečakané miesta v cieľovom systéme. Súbory na nesprávnom mieste potom môžu slúžiť na spustenie cudzieho kódu, čo fakticky znamená stratu kontroly nad počítačom.

## Bol niekto napadnutý?

Podľa TechCrunchu nie je dôkaz, že by chybu niekto zneužil v reálnych útokoch. Microsoft zneužitie hodnotí ako menej pravdepodobné a chyba nebola pred opravou zverejnená. Hráči, ktorí majú hru aktualizovanú cez Steam alebo aplikáciu Xbox, dostanú opravu automaticky.

## Rekordný Patch Tuesday

Oprava v Age of Empires bola jednou z mnohých. Rapid7 napočítal v júlových aktualizáciách Microsoftu, vydaných 14. júla 2026, 622 opravených zraniteľností vrátane rekordných 416 len vo Windows. TechCrunch rastúce čísla čiastočne spája s tým, že bezpečnostní analytici nachádzajú chyby rýchlejšie pomocou AI nástrojov.

## Prečo sú hry cieľom

Hry pre viacerých hráčov často sťahujú mapy, módy a scenáre od iných hráčov, a preto sa môžu stať cestou pre škodlivé súbory. Rovnaký vzorec sa objavil aj v iných tituloch, kde sa na doručenie kódu použil vlastný obsah alebo pozvánky do hry. Hra z roku 1999 pripomína, že starý kód môže zostať zraniteľný roky, ak titul dostane novú verziu a znova sa sprístupní online novým hráčom.

## Čo majú hráči robiť

Aktualizovať hru a kým oprava nie je nainštalovaná, dávať si pozor pri vstupe do lobby neznámych hráčov a pri automatickom prijímaní vlastného obsahu.

Písali o tom aj [Rapid7](https://www.rapid7.com/blog/post/em-patch-tuesday-july-2026/).

Zdroj: [TechCrunch](https://techcrunch.com/2026/07/15/microsoft-patches-bug-in-video-game-age-of-empires-ii/), 15. júla 2026
