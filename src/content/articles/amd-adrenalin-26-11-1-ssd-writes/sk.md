---
title: "Ovládač AMD 26.11.1 opravuje nadmerné zápisy na systémový disk"
description: "Chyba mohla skracovať životnosť SSD."
cover: "/images/library/lib-hw-cpu/cover.webp"
coverAlt: "Zbierka historických procesorov"
coverCredit: "Foto: Martijn Boer / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Collection_of_historical_CPUs.jpg"
tags: [it-správy, hardvér, PC komponenty, hry]
date: 2026-11-12 19:45
---

AMD vydalo voliteľný ovládač Radeon Adrenalin Edition 26.11.1, ktorý opravuje chybu, pri ktorej posledné ovládače zapisovali na systémový disk veľké množstvo dát, aj keď bol počítač nečinný. O vydaní informoval web DSOGaming 12. novembra 2026 a TechPowerUp písal o oprave na základe poznámok k vydaniu od AMD.

## Chyba

Podľa TechPowerUp AMD vystopovalo problém v komponente External Events Client Module (atieclxx.exe) v ovládačoch 26.10.1 a 26.10.2. Podľa hlásení používateľov bola rýchlosť zápisu 0,3 až 5 MB za sekundu. Na nečinnom počítači to dáva približne 26 až 432 GB denne, čo môže časom citeľne skrátiť životnosť SSD. Doteraz si postihnutí používatelia museli pomôcť vypnutím External Events Utility, vypnutím Resizable BAR alebo komunitným open-source nástrojom.

## Oprava

Poznámky k 26.11.1 uvádzajú dve opravy. Prvá rieši nadmerné zápisy na systémový disk pri nečinnom systéme na kartách Radeon RX 7000 a novších. Druhá rieši nadmerné zápisy pri presúvaní alebo zmene veľkosti okien aplikácií. Nie je jasné, či sa chyba týkala aj starších kariet.

AMD tiež upozorňuje, že vo Windows 10 sa po inštalácii môže vypnúť Smart Access Memory. Kto vypol Resizable BAR ako obchádzku, mal by ho znova zapnúť.

## Známe problémy

Ovládač stále uvádza niekoľko známych problémov. Assassin's Creed Black Flag Resynced môže na kartách RX 7000 padať alebo hlásiť vypršanie ovládača. War Thunder môže mať výpadky na kartách RX 5000, pre ktoré AMD odporúča zostať pri ovládači 26.9.1. Niektorým používateľom RX 9000 môže padať Cyberpunk 2077 so zapnutým generovaním snímok počas prehrávania videa na druhom displeji a Phantom Blade Zero má na RX 9000 chyby vo vlasoch, ak nie je vypnuté High-Quality Hair. Ďalšie položky sa týkajú Call of Duty: Modern Warfare Remastered a Gears of War: Reloaded na notebookoch s Ryzen AI.

## Čo robiť

Majitelia kariet RX 7000 a RX 9000, ktorí si všimli vysokú aktivitu disku, by mali aktualizovať. Keďže 26.11.1 je voliteľný ovládač, kto uprednostňuje stabilitu, môže počkať aj na ďalšie odporúčané vydanie, ktoré by malo obsahovať rovnakú opravu.

Písali o tom aj [TechPowerUp](https://techpowerup.com/354756/amd-patches-radeon-ssd-write-bug-in-adrenalin-26-11-1-optional-driver).

Zdroj: [DSOGaming](https://www.dsogaming.com/news/amd-adrenalin-edition-26-11-1-driver-available-for-download/), 12. novembra 2026
