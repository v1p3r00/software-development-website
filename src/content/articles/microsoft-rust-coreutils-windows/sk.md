---
title: "Microsoft prináša Rust Coreutils natívne na Windows"
description: "Balík obsahuje uutils coreutils, findutils a grep kompatibilný s GNU."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, linux, open source, vývoj]
date: 2026-06-10 19:45
---

Microsoft vydal Coreutils for Windows, balík, ktorý prináša známe nástroje príkazového riadka v štýle Linuxu do Windows bez WSL. OMG! Ubuntu 10. júna 2026 informoval o vydaní, ktoré Microsoft oznámil na vývojárskej konferencii Build 2026.

## Postavené na uutils

Balík vychádza z uutils, reimplementácie GNU coreutils napísanej v jazyku Rust. Ubuntu už uutils v posledných vydaniach prevzalo, hoci pre niektoré komponenty stále dodáva GNU coreutils. Balík od Microsoftu je jeden binárny súbor, ktorý spája uutils coreutils, uutils findutils a s GNU kompatibilný grep.

Obsahuje bežné príkazy ako `cat`, `cp`, `ls`, `mv` a `uptime`. Príkazy závislé od funkcií len pre POSIX, napríklad `chmod`, `chown` a `kill`, chýbajú, pretože Windows rieši oprávnenia a signály procesov inak.

## Bez linuxovej vrstvy

Coreutils for Windows nepoužíva Windows Subsystem for Linux ani inú vrstvu kompatibility. Nástroje sa inštalujú natívne a bežia priamo v Príkazovom riadku a PowerShelli. Cieľom Microsoftu je, aby vývojári mohli používať rovnaké príkazy, prepínače a reťazenia vo Windows, Linuxe, macOS, WSL aj kontajneroch.

To je dôležité pre vývojárov, ktorí píšu zostavovacie skripty alebo dokumentáciu fungujúcu na všetkých platformách. Doteraz na tie isté príkazy potrebovali používatelia Windows WSL, Git Bash, Cygwin alebo podobné nástroje.

## Inštalácia

Balík sa dá nainštalovať príkazom `winget install Microsoft.Coreutils`. Samostatný súbor .exe je dostupný aj vo vydaní projektu na GitHube vo verzii 2026.5.29.

## Výhrady

Niektoré príkazy kolidujú so vstavanými príkazmi CMD alebo PowerShellu s rovnakým názvom, napríklad `ls` a `cat`, ktoré PowerShell už mapuje na vlastné cmdlety. Správanie sa môže od Linuxu líšiť aj pre rozdiely v koncoch riadkov, chýbajúce signály POSIX a spôsob fungovania oprávnení. Microsoft na GitHube zverejňuje tabuľku kompatibility, ktorá ukazuje, ako sa každý príkaz správa v jednotlivých shelloch.

## Kontajnery WSL

Na tej istej konferencii Microsoft oznámil aj kontajnery WSL, ktoré spúšťajú linuxové kontajnery vo Windows bez Docker Desktop, Podmanu či podobných nástrojov. Obe oznámenia spolu ukazujú, že Microsoft chce z Windows spraviť pohodlnejší domov pre vývojárov, ktorí trávia veľa času v linuxových nástrojoch.

Kód projektu je na [GitHube](https://github.com/microsoft/coreutils).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/microsoft-release-windows-coreutils), 10. júna 2026
