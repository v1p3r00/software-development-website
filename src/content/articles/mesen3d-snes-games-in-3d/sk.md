---
title: "Emulátor Mesen3D chce hrať hry zo SNES v 3D, začína časťami Chrono Trigger"
description: "Raná odnož emulátora Mesen nahrádza sprity a pozadia zo SNES 3D modelmi cez grafické balíky pre každú hru. Prvé demo pokrýva štyri scény z Chrono Trigger."
cover: "/images/library/lib-gaming-retro/cover.webp"
coverAlt: "Klasická 16-bitová herná konzola s ovládačom"
coverCredit: "Foto: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sega-Mega-Drive-JP-Mk1-Console-Set.jpg"
tags: [it-správy, gaming, modding, emulácia]
date: 2026-12-21 07:07
image: /articles/mesen3d-snes-games-in-3d/share-sk.jpg
---

Nový open source projekt Mesen3D chce hráčom umožniť spúšťať hry pre Super Nintendo v plnej 3D grafike. Emulátor zverejnil na GitHube vývojár vystupujúci pod menom BurguerJohn. Spúšťa štandardné obrazy kaziet SNES a podporované scény nahrádza 3D modelmi. DSOGaming o projekte informoval 20. decembra. Zatiaľ existuje jediné demo, ktoré pokrýva štyri miesta z RPG Chrono Trigger od Square z roku 1995.

## Odnož Mesenu s grafickými balíkmi

Podľa popisu projektu je Mesen3D odnožou emulátora Mesen pre Windows x64. Stavia na emulátore Mesen2 od SourMesena a na lokálnej odnoži MesenCE. Samotný emulátor spúšťa hru bežným spôsobom a podporované scény vykresľuje grafický balík.

Každý balík patrí ku konkrétnemu vydaniu hry. Mesen3D rozpozná súbor kazety podľa jeho odtlačku SHA-256 a načíta zodpovedajúci balík. Kazety bez balíka bežia s pôvodnou grafikou SNES. Balík obsahuje grafické podklady, zdrojové súbory, generátory, dokumentáciu a testy pre jednu verziu hry.

DSOGaming upozorňuje, že ide o iný prístup než pri emulátore 3dSen, ktorý mení hry z NES na 3D univerzálnou voxelovou metódou. Mesen3D potrebuje pre každú hru samostatný, ručne vytvorený balík. Je to viac práce, ale umožňuje to vlastné 3D modely postáv a pozadí.

## Demo Chrono Trigger

Jediný doteraz dostupný balík je pre americkú verziu Chrono Trigger. Pokrýva Cronov dom, Leene Square, zvon a Gatovu arénu. Ostatné časti hry sa zobrazujú v pôvodnej grafike SNES.

Medzi 3D balíkom a pôvodnou grafikou sa prepína klávesmi 1 a 2 alebo skratkou Ctrl+H. Ctrl+0 vráti kameru do pôvodnej polohy, Ctrl+G vráti hráčovi ovládanie počas prehrávania záznamu a Esc preskočí aktuálnu animáciu.

## Požiadavky a stav

Mesen3D beží na 64-bitovom Windowse 10 alebo 11 s Direct3D 11. Vydanie obsahuje Python aj .NET a spustiteľný súbor nie je podpísaný. Hráči musia mať vlastné nekomprimované ROM súbory .sfc alebo .smc, pretože stiahnutý balík neobsahuje žiadne hry. Kompilácia zo zdrojového kódu vyžaduje Python 3.9 alebo novší, .NET 8 SDK a Visual Studio 2022 s nástrojmi pre C++. Projekt je pod licenciou GPL 3.0 a označuje sa za neoficiálny.

Popis obsahuje aj postup pri aktualizácii. Pred prechodom na novú verziu treba zálohovať priečinok player, každé nové vydanie rozbaliť do prázdneho priečinka a uložené hry a stavy zo starých priečinkov Saves a SaveStates skopírovať do nových priečinkov, ktoré sú teraz oddelené pre každú kazetu. Postup pamätá aj na hráčov, ktorí prechádzajú zo staršej verzie 0.1.0.

Ide o prvú verziu a projekt je v ranom štádiu. DSOGaming označuje zámer za príliš ambiciózny a poznamenáva, že ani autor nevie, či ho dokáže dokončiť. Repozitár neobsahuje plán vývoja. Obsahuje však návod, ako pridať novú hru, takže balíky môžu vytvárať aj iní modderi.

## Čo to znamená pre vás

Ak vlastníte Chrono Trigger a máte počítač s Windowsom, môžete si štyri 3D scény vyskúšať už teraz a porovnať ich s pôvodnou grafikou. Úplnú 3D verziu akejkoľvek hry zatiaľ nečakajte. Rozhodujúce bude, či sa do tvorby balíkov pustia aj ďalší vývojári, pretože každá hra potrebuje vlastnú sadu modelov a pre jedného človeka je to obrovská práca.

Zdroj: [DSOGaming](https://www.dsogaming.com/news/mesen3d-aims-to-let-you-play-your-favourite-snes-games-in-full-3d/), [Mesen3D na GitHube](https://github.com/BurguerJohn/Mesen3D)
