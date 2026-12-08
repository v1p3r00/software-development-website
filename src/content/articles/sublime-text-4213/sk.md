---
title: "Sublime Text 4213 prechádza na Python 3.14"
description: "Zostavenie pridáva aj prepísané zvýrazňovanie C# a témy ikon súborov."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, vývoj, aplikácie]
date: 2026-09-21 20:15
---

Sublime HQ vydal Sublime Text build 4213, prvú veľkú aktualizáciu editora kódu od mája 2025. Najväčšia zmena je pod kapotou: zásuvné moduly teraz predvolene bežia na Pythone 3.14 namiesto Pythonu 3.8. Server OMG! Ubuntu o vydaní informoval 21. septembra 2026.

## Python 3.14 pre zásuvné moduly

Systém zásuvných modulov v Sublime Text stojí na vstavanom prostredí Pythonu. Podpora Pythonu 3.8 skončila v roku 2024, takže prechod na 3.14 dáva vývojárom modulov aktuálny jazyk aj štandardnú knižnicu. Staré prostredie Python 3.3 je stále súčasťou balíka, ale predvolene je vypnuté a podľa vývojárov ho odstráni niektorý budúci build. Moduly, ktoré ho ešte potrebujú, bude treba aktualizovať.

## Funkcie editora

Build 4213 obsahuje prepísanú definíciu syntaxe C#, čo by malo priniesť presnejšie zvýrazňovanie moderného kódu v C#. Témy ikon súborov sa teraz dajú definovať v JSON, takže balíky môžu meniť ikony na bočnom paneli a na kartách. Nový príkaz `open_terminal` otvorí terminál v aktuálnom priečinku. Selektory rozsahov dostávajú operátor `>`, ktorý zachytí iba priame podradené rozsahy, čo pomôže pri tvorbe tém a syntaxí.

Ak sa súbor zmenil mimo editora, história krokov späť sa už neobnoví, čím sa predíde mätúcim krokom. Build podporuje repozitáre Git s formátom reftables a pridáva nastavenie `io_workers` na riadenie súborových operácií na pozadí.

## Opravy pre Linux

Používatelia Linuxu dostávajú dlhý zoznam opráv. Týkajú sa modálnych dialógov, preťahovania z Chromu do editora, schránky primárneho výberu, zaseknutých modifikačných klávesov, alternatívnych znakov v KDE, preťahovania kariet vo Waylande a premennej PATH pri ukladaní cez pkexec alebo gksudo.

## Ako ho získať

Na Ubuntu a ďalších systémoch založených na Debiane sa Sublime Text inštaluje z balíka DEB alebo z oficiálneho repozitára APT, ktorý aktualizácie doručuje automaticky. Existuje aj neoficiálny Snap od komunity Snapcrafters, inštalácia: `sudo snap install sublime-text --classic`. Sublime Text sa dá vyskúšať zadarmo, na trvalé používanie treba licenciu.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/sublime-text-python-3-14-update), 21. septembra 2026
