---
title: "Mosaic pridáva do GNOME Shell automatické dláždenie okien"
description: "Rozšírenie funguje s GNOME 45 a novšími a má prepínač v rýchlych nastaveniach."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, desktop, open source]
date: 2026-07-30 02:15
---

Rozšírenie Mosaic pre GNOME Shell pridáva do prostredia GNOME automatické dlaždicové usporiadanie okien, ktoré sa dá podľa potreby zapnúť a vypnúť. OMG! Ubuntu ho predstavil 29. júla 2026. Funguje s GNOME 45 a novšími verziami a dá sa nainštalovať z oficiálnej stránky rozšírení GNOME.

## Čo robí

Keď je automatické dlaždicovanie zapnuté, okná sa na obrazovke usporiadajú bez prekrývania. Každé nové okno dostane pri otvorení svoje miesto a ostatné sa zmenšia, aby mu ho uvoľnili. Po vypnutí sa vráti bežný plávajúci režim GNOME, hoci niektoré funkcie dlaždicovania zostanú dostupné. Medzi režimami sa prepína prepínačom v Rýchlych nastaveniach.

Mosaic podľa svojej stránky na GitHube používa stromový prístup v štýle i3. V tomto modeli, známom zo správcu okien i3, sa obrazovka delí na kontajnery, ktoré sa dajú ďalej deliť vodorovne alebo zvisle, ako konáre stromu.

## Pôvod

Mosaic vznikol ako fork rozšírenia Pop Shell, ktoré vytvorila firma System76 pre svoju distribúciu Pop!_OS. Podľa projektu ho inšpiroval blogový príspevok „Rethinking Window Management“ od dizajnéra GNOME Tobiasa Bernarda o tom, ako by dlaždicovanie mohlo zapadnúť do GNOME. Cieľom projektu je podľa jeho opisu jednoduchá a intuitívna správa okien s minimálnou konfiguráciou a rozumnými predvolenými hodnotami. Kód je na GitHube pod účtom jardon.

## Klávesové skratky

- Super + Enter: vstup do režimu správy okien.
- O: zmena orientácie rozdelenia.
- Šípky alebo klávesy vim: presun aktívneho okna.
- Ctrl + šípky, potom Enter: výmena okna s iným.
- Super + G: prepnutie okna medzi plávajúcim a dlaždicovým režimom.
- Super + R: režim zmeny veľkosti.

OMG! Ubuntu zistil, že niektoré skratky nie vždy reagovali alebo ich zachytila aktívna aplikácia a že zmena veľkosti spoľahlivejšie fungovala ťahaním medzier medzi oknami myšou.

## Inštalácia

Najjednoduchšie je nainštalovať rozšírenie číslo 8502 zo stránky extensions.gnome.org, ideálne pomocou aplikácie Extension Manager. Zostavenie zo zdrojového kódu sprístupní viac skratiek, ale zmení niektoré skratky samotného GNOME Shell. Používatelia Ubuntu by mali najprv vypnúť vstavaného asistenta dlaždicovania v Nastaveniach, v časti Pracovná plocha, aby sa predišlo konfliktom.

## Porovnanie

Podľa OMG! Ubuntu je Mosaic jednoduchší ako Tiling Shell, ďalšie populárne rozšírenie s vlastnými rozloženiami a viac nastaveniami. Pre tých, čo chcú dlaždicovanie len občas a nechcú sa učiť plnohodnotného dlaždicového správcu okien, je prepínač na požiadanie praktickou strednou cestou.

Písali o tom aj [GNOME Extensions](https://extensions.gnome.org/extension/8502/mosaic).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/mosaic-automatic-window-tiling-gnome-shell), 30. júla 2026
