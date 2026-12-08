---
title: "Androidové autorádiá dostávajú botnetový malvér cez vstavané aktualizácie"
description: "Podľa Kaspersky sa nakazené jednotky menia na nástroje reklamných podvodov a proxy uzly."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, bezpečnosť, malvér, autá]
date: 2026-08-24 13:15
---

Výskumníci Kaspersky našli malvér v autorádiách s Androidom, ktorý prichádza cez ich vlastný zabudovaný aktualizátor softvéru. Infikované zariadenia sa menia na nástroje reklamných podvodov a uzly proxy botnetu. Server Help Net Security o zisteniach informoval 24. augusta 2026.

## Ktoré zariadenia

Postihnuté jednotky bežia na firmvéri od DoFun, čínskej firmy, ktorá dodáva softvér pre dodatočne montované autorádiá, teda dotykové jednotky inštalované namiesto továrenského rádia. Kaspersky nemenoval konkrétne značky áut a správa neuvádza ani počet infikovaných zariadení.

## Ako infekcia prebieha

Vstupným bodom je TWCore, legitímna systémová aplikácia v jednotkách, ktorá zbiera analytické údaje a doručuje aktualizácie softvéru. Pokyny dostáva od sprostredkovateľa správ na doméne cardoor[.]cn. Nastavenie installNotExists jej umožňuje inštalovať aplikácie, ktoré na zariadení pôvodne neboli. Podľa Kaspersky ide o prvý zdokumentovaný malvér pre autorádiá s reťazcom infekcie vytvoreným špeciálne pre tento typ zariadenia.

Útok má tri fázy. Malý dropper JarService rozbalí ďalšiu fázu. Zavádzač potom odošle údaje o zariadení a dostane odkaz na hlavný škodlivý kód, ktorého Kaspersky našiel sedem variantov. Hlavný kód sa ozýva každých 90 minút, posiela rozlíšenie obrazovky, model, názov siete Wi-Fi a adresu MAC a čaká na príkazy. Pozná deväť príkazov vrátane príkazov na načítanie nového kódu. Používať bolo vidieť len dva z nich a dva z troch príkazov na načítanie kódu ešte neboli dokončené.

## Kto za tým stojí

Kaspersky s vysokou istotou pripisuje kampaň skupine MoYu, ktorá je spojená s botnetom BADBOX. BADBOX prvýkrát identifikovala firma HUMAN Security v roku 2023 na lacných androidových TV boxoch a tabletoch. Tím Deepfield z Nokie nezávisle našiel rovnaký reverzný proxy modul s názvom zhima na televíznych set-top boxoch.

## Prečo útočiť na autorádio

Podľa výskumníkov Kaspersky autorádio zvyčajne neobsahuje nič, čo by malo pre útočníka hodnotu. Hodnotou je internetové pripojenie zariadenia. Cez proxy modul môžu zločinci smerovať svoju prevádzku cez tisíce bežných pripojení, čím skrývajú podvody a útoky za adresy, ktoré vyzerajú ako bežní používatelia. Podľa Kaspersky to potvrdzuje, že konečným cieľom útočníkov je vybudovať proxy botnet.

## Čo bude ďalej

DoFun dieru zavrel po tom, čo mu ju Kaspersky dôverne nahlásil. Majitelia dodatočne montovaných autorádií s Androidom by mali inštalovať aktualizácie firmvéru a dávať si pozor na jednotky neznámych značiek. Záverom Kaspersky je, že pripojené automobilové platformy dnes potrebujú ochranu pred malvérom rovnako ako telefóny a počítače.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/08/24/android-malware-car-head-unit-badbox/), 24. augusta 2026
