---
title: "Faugus Launcher pridáva podporu Epic Games Store na Linuxe"
description: "Open-source spúšťač hier rýchlo zlepšuje podporu Epicu."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, hry, open source]
date: 2026-12-07 14:15
---

Faugus Launcher, open source spúšťač hier pre Linux, teraz podporuje Epic Games Store. Verzia 2.6.3 umožňuje prihlásiť sa do Epicu, vybrať si z vlastnených hier a nainštalovať ich, informoval GamingOnLinux 7. decembra.

## Ako podpora Epicu funguje

Faugus Launcher používa Legendary, rovnaký open source backend pre Epic, na ktorom stojí Heroic Games Launcher a ktorý vyvíja tím Heroic. Hráči sa prihlásia na obrazovke Epic vo Faugus. Potom sa po kliknutí na pole Title zobrazia všetky hry, ktoré účet vlastní, a písaním sa zoznam filtruje. Nové pole umožňuje zvoliť, kam sa hra nainštaluje.

Spúšťač pri štarte každú hru skontroluje. Ak inštalácia chýba alebo je neúplná, Faugus ju automaticky nainštaluje alebo aktualizuje. Kontextové menu dostalo možnosti Repair (oprava) a Uninstall (odinštalovanie) a starší inštalátor pre Epic bol odstránený.

Podľa GamingOnLinux podporu Epicu podnietil príchod Fortnite na Linux, ktorý je zatiaľ v beta verzii.

## Ďalšie zmeny vo verzii 2.6.3

Spúšťač teraz môže zobrazovať ikony platformy alebo obchodu, z ktorého hra pochádza. Po aktualizácii sa zobrazia poznámky k vydaniu, čo sa dá vypnúť. Balík AppImage teraz vychádza v dvoch verziách. Verzia Full obsahuje všetky závislosti. Verzia Light používa balíky, ktoré už v systéme sú, napríklad pillow, pygobject, gtk4, libadwaita, libmanette a webkitgtk-6.0, takže sťahovanie je menšie.

## Prečo na tom záleží

Obchod Epic nemá oficiálneho klienta pre Linux. Hráči na Linuxe sa doteraz k svojej knižnici Epic dostávali cez nástroje ako Heroic alebo Lutris a hry pre Windows spúšťali zvyčajne cez Proton alebo Wine. Faugus pridáva ďalšiu možnosť pre tých, ktorí uprednostňujú jeho jednoduchšie rozhranie. Keďže používa Legendary, stavia na kóde, ktorý komunita Heroic testuje už roky.

Faugus Launcher je ľahký spúšťač na spúšťanie hier pre Windows na Linuxe. Obľúbili si ho používatelia Steam Decku a desktopového Linuxu, ktorí chcú spravovať hry mimo Steamu na jednom mieste.

Rýchle tempo aktualizácií naznačuje, že integrácia Epicu sa bude ďalej zlepšovať. Používatelia môžu problémy hlásiť na stránke projektu na GitHube.

Pozrite si [vydanie Faugus Launcher 2.6.3](https://github.com/Faugus/faugus-launcher/releases/tag/2.6.3) a [projekt Legendary](https://github.com/legendary-gl/legendary).

Zdroj: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/faugus-launcher-brings-epic-games-store-support/), 7. decembra 2026
