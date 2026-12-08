---
title: "Linux 7.5 nahradí kód zlib z roku 1998"
description: "Kompresný kód jadra vychádza zo zlib 1.1.3 a prejde na najnovšiu verziu."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, jadro]
date: 2026-12-06 17:15
---

Jadro Linux konečne aktualizuje svoj kompresný kód zlib, ktorého časti pochádzajú z roku 1998. Greg Kroah-Hartman zaradil sériu úprav, ktoré dorovnajú kód DEFLATE v jadre s upstream zlib, napísal Phoronix 6. decembra. Zmeny sú vo vetve char-misc-next a majú sa dostať do jadra po otvorení merge window Linuxu 7.5 koncom decembra.

## Kód z minulého storočia

Jadro má vlastnú kópiu kompresného kódu zlib v `lib/zlib_deflate`. Vychádza zo zlib 1.1.3, ktorá vyšla v júli 1998. Napriek veku sa používa na viacerých dôležitých miestach: súborové systémy Btrfs a F2FS ho používajú na kompresiu, ponúka ho Crypto API jadra a komprimuje diagnostické dáta po pádoch a panikách.

## Verzia po verzii

Kroah-Hartman neskáče rovno na najnovšie vydanie. Úpravy posúvajú kód po jednotlivých upstream verziách, z 1.1.3 na 1.1.4, potom 1.2.0 a ďalej cez 1.2.3 z roku 2005. Keď je každá verzia samostatným krokom, je ľahšie nájsť príčinu, ak sa niečo pokazí, pretože vývojári môžu históriu prehľadať cez bisect a presne vidieť, ktorá aktualizácia priniesla regresiu.

## Nový správca

Kroah-Hartman, ktorý spravuje stabilnú sériu jadra a viacero subsystémov, sa zapísal aj ako správca zlib v jadre. Svoju úlohu opísal skromne: kód v skutočnosti nespravuje, ale bude zodpovedný za synchronizáciu verzie v jadre so zmenami v upstream zlib.

Podľa Phoronixu sa kópii v jadre dlho venovala malá pozornosť. Je to bežné pri kóde, ktorý funguje dosť dobre. Starej kópii však chýbajú opravy chýb a bezpečnostné opravy, ktoré upstream za takmer tri desaťročia urobil, a každý rozdiel sťažuje budúcu synchronizáciu.

## Čo si všimnú používatelia

Spočiatku asi málo. Phoronix neuviedol žiadne údaje o výkone. Hlavným prínosom je údržba: keď jadro sleduje upstream zlib, budúce opravy sa doň dostanú s oveľa menšou námahou. Používatelia kompresie v Btrfs alebo F2FS dostanú zmenu s Linuxom 7.5, ktorý sa čaká v prvých mesiacoch roka 2027.

Zdroj: [Phoronix](https://www.phoronix.com/news/Linux-7.5-Zlib-Update), 6. decembra 2026
