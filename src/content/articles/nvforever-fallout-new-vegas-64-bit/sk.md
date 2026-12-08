---
title: "NVForever prenáša Fallout: New Vegas na 64-bitový engine"
description: "Tím módderov pracoval na porte niekoľko mesiacov a vydal novú verziu."
cover: "/images/library/lib-modding-case/cover.webp"
coverAlt: "Dvaja moderi stavajú vlastnú skriňu PC na výstave"
coverCredit: "Foto: D-Kuru / Wikimedia Commons, CC BY-SA 3.0 at"
coverSource: "https://commons.wikimedia.org/wiki/File:Case_modding-case_modders_-_gamescom_2009_PNr%C2%B00146.JPG"
tags: [it-správy, hry, modding]
date: 2026-12-07 15:15
---

NVForever, fanúšikovský náhradný engine pre Fallout: New Vegas, dosiahol verziu 0.9.2. Projekt prestavuje engine hry od nuly ako moderný 64-bitový program napísaný v jazyku Rust, pričom hráči používajú dátové súbory zo svojej vlastnej kópie hry. DSOGaming o vydaní písal 7. decembra.

## Čo je NVForever

Projekt sa opisuje ako open source reimplementáciu enginu za hrou Fallout: New Vegas vytvorenú metódou čistej miestnosti a napísanú od nuly v Ruste. Neobsahuje žiadny obsah od Bethesdy. Používatelia ho nasmerujú na priečinok Data svojej legálne kúpenej kópie a program tieto súbory číta bez úprav. Podľa staršieho príspevku na RPG Codex neobsahuje kód od Bethesdy, Obsidianu ani Gamebryo a vznikol z verejnej dokumentácie a pozorovania pôvodnej hry. Prístup je podobný ako pri OpenMW, open source engine pre The Elder Scrolls III: Morrowind.

Pôvodná hra z roku 2010 beží na 32-bitovom engine, čo obmedzuje dostupnú pamäť a pri silno módovaných inštaláciách často spôsobuje pády. 64-bitová reimplementácia toto obmedzenie odstraňuje.

## Funkcie

NVForever už číta archívy, pluginy, modely, textúry a animácie hry a načítava púšť Mojave s fyzikou, AI, bojom, dialógmi, úlohami a skriptami. Podporuje klasický V.A.T.S. aj režim Mark and Fire. Medzi grafickými možnosťami sú FSR 3.1, DLSS, HDR a objemové mraky. Verzia 0.9.0 pridala kooperáciu až pre šiestich hráčov a rozdelenú obrazovku. Je tu aj fotorežim a experimentálny prevod uložených pozícií z pôvodnej hry. Spúšťač obsahuje správcu módov, podporu Mod Organizer 2 a populárny balík Stewie's Tweaks.

Niektoré veci ešte chýbajú. Plná podpora rozšírenia skriptov NVSE, ktoré potrebuje mnoho veľkých módov, zatiaľ nie je hotová a vo V.A.T.S. chýbajú silné útoky a míny.

## Požiadavky

Hráči potrebujú Fallout: New Vegas vo verzii 1.4.0.525 so všetkými DLC. Testovaná bola len verzia zo Steamu. Engine beží na 64-bitových Windows 10 a 11 a na 64-bitovom Linuxe vrátane Steam Decku. Macy s Apple Silicon a Android majú experimentálnu podporu, no bez oficiálnych stiahnutí. Treba grafickú kartu s podporou Vulkan alebo DirectX 12 a asi 10 GB miesta navyše k hre. FSR vyžaduje Vulkan a DLSS vyžaduje Windows a kartu Nvidia RTX.

NVForever vychádza pod licenciou GPL-3.0-or-later. Spravuje ho účet LootJunkieAzza na GitHube, vzniká vo voľnom čase s pomocou externých prispievateľov. Spúšťač inštaluje aktualizácie a predchádzajúcu verziu ponecháva na návrat.

Pozrite si [web NVForever](https://nv-forever.com/) a [vydania na GitHube](https://github.com/LootJunkieAzza/NVForever/releases).

Zdroj: [DSOGaming](https://www.dsogaming.com/mods/nvforever-brings-fallout-new-vegas-to-a-64-bit-engine/), 7. decembra 2026
