---
title: "Intel zverejnil chybu Hyper-Threadingu v procesoroch 12., 13. a 14. generácie, opravu nechystá"
description: "Novembrová dokumentácia Intelu opisuje oneskorenie vlákien v čipoch Alder Lake, Raptor Lake a niektorých Core Ultra. Zmierniť ho môže BIOS."
cover: "/images/library/lib-hw-cpu-2/cover.webp"
coverAlt: "Procesorový modul s rozvádzačom tepla"
coverCredit: "Foto: Thomas Schanz / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:HP-HP9000-PARISC-PA8000-CPU_005.jpg"
tags: [it-správy, hardware, intel, procesory]
date: 2026-12-08 07:38
---

Intel zdokumentoval novú chybu procesorov (erratum), ktorá sa týka stolových procesorov Core 12., 13. a 14. generácie aj viacerých mobilných čipov Core Ultra. Záznam pribudol v novembrových aktualizáciách špecifikácií za rok 2026 a ako prvý o ňom informoval nemecký web PC Games Hardware. Problém sa môže prejaviť pri zapnutom Hyper-Threadingu. Intel ho označil ako „No Fix", teda bez opravy, pripúšťa však, že ho môže zmierniť BIOS.

Na rozdiel od problému s napätím, ktorý v roku 2024 trvalo poškodil niektoré procesory Raptor Lake, táto chyba čipy neničí, ako to 7. decembra zhrnul PC Gamer.

## Čo Intel napísal

Erratum nesie názov „Unexpected System Software Behavior on Systems With Intel Hyper-Threading Technology Enabled". Podľa opisu Intelu sa môže vykonávanie inštrukcií na jednom logickom vlákne oneskoriť, ak druhé vlákno na rovnakom fyzickom jadre spracúva inštrukcie s dlhou latenciou a zároveň nastanú určité mikroarchitektonické podmienky.

Hyper-Threading je technológia Intelu na súbežné spracovanie dvoch vlákien jedným fyzickým jadrom. Ak sa jedno vlákno zasekne za pomalými inštrukciami svojho suseda, systémový softvér sa môže správať neočakávane, vysvetlil Wccftech.

Intel neuviedol, ktoré inštrukcie chybu spúšťajú, ako často sa vyskytuje ani aké dlhé môžu byť oneskorenia. Podľa Notebookchecku preto nie je jasný jej skutočný dopad.

## Ktorých čipov sa to týka

Chyba má v dokumentácii jednotlivých rodín odlišné označenie:

- ADL095 pre Alder Lake (Core 12. generácie)
- RPL081 pre Raptor Lake a Raptor Lake Refresh (13. a 14. generácia), podľa PC Gamer aj pre niektoré serverové čipy Xeon
- MTL085 pre Meteor Lake (Core Ultra série 100)
- ARL080 pre Arrow Lake-U (Core Ultra série 200U)

PC Gamer upozornil, že stolové čipy Arrow Lake zo série Core Ultra 200S chyba nepostihuje, pretože Hyper-Threading vôbec nemajú. Intel túto funkciu z novších výkonných jadier Lion Cove, ktoré používajú Lunar Lake a Arrow Lake, odstránil v prospech jednovláknového výkonu, napísal Wccftech.

## Oprava nebude, firmvér však môže pomôcť

Označenie „No Fix" znamená, že Intel neplánuje meniť samotný kremík. Dokumentácia však uvádza, že chybu môže zmierniť BIOS. Wccftech zdôraznil, že výrobcom základných dosiek nič nebráni riešiť problém aktualizáciou firmvéru.

Podľa Wccftech zatiaľ nič nenasvedčuje tomu, že by bežné aplikácie alebo hry citeľne spomalili. Web neodporúča preventívne vypínať Hyper-Threading bez ďalších dôkazov a pripomenul, že Intel neponúka žiadne riešenie na úrovni používateľa.

## Známe meno v zozname chýb

Pre majiteľov počítačov s 13. a 14. generáciou to nie je prvá nepríjemná správa. V roku 2024 Intel pripísal rozšírené pády stolových čipov Raptor Lake príliš vysokým požiadavkám na napätie, ktoré niektoré procesory trvalo degradovali. Firma vydala opravy mikrokódu cez aktualizácie BIOSu a predĺžila záruku.

PC Gamer označil nové erratum za oveľa menej vážne. Podobné zoznamy chýb sú bežné: každý moderný procesor má súpis známych odchýlok od špecifikácie a väčšinu z nich potichu vyrieši firmvér, prípadne sa pri bežnom používaní vôbec neprejavia.

## Čo to znamená pre vás

Ak máte stolový počítač s procesorom Intel 12., 13. alebo 14. generácie, prípadne notebook s čipom Meteor Lake či Arrow Lake-U, zatiaľ netreba robiť nič navyše. Udržiavajte BIOS základnej dosky alebo notebooku aktuálny, pretože práve tam by prípadné zmiernenie prišlo. Rovnako radí aj PC Gamer, čo platí aj pre staršiu opravu napätia.

Vypnutie Hyper-Threadingu by síce odstránilo podmienku opísanú v errate, znížilo by však viacvláknový výkon a zatiaľ nikto nepreukázal merateľný problém, ktorý by to ospravedlnil.

Zdroj: [PC Gamer](https://www.pcgamer.com/hardware/processors/intel-13th-gen-and-14th-gen-cpus-confirmed-to-have-yet-more-issues-this-time-thankfully-not-of-the-chip-killing-variety/), [Notebookcheck](https://notebookcheck.net/Intel-finds-Hyper-Threading-bug-affecting-multiple-Core-CPU-generations-but-has-no-fix-for-it.1468434.0.html), [Wccftech](https://wccftech.com/intel-discovers-hyper-threading-bug-that-affected-multiple-cpu-generations/), [PC Games Hardware](https://www.pcgameshardware.de/Core-i9-14900K-CPU-279978/News/HT-SMT-Fehler-Dokumentation-1561804/)
