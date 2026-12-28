---
title: "Dekompilovaný Fallout 4 dostal vykresľovanie cez DirectX 12, ray tracing a DLSS"
description: "Projekt od moddera theSchizz92 stavia na čerstvo dekompilovanom Fallout 4. V jednom porovnaní stúpla snímková frekvencia zo 69 na 125 FPS."
cover: "/images/library/lib-gaming-pc-2/cover.webp"
coverAlt: "Herné PC so svietiacimi komponentmi za skleneným bokom"
coverCredit: "Foto: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming-PC_20240426_HOF2496-HDR_RAW-Export.png"
tags: [it-správy, modding, gaming]
date: 2026-12-28 07:17
image: /articles/fallout-4-decompiled-dx12-mod/share-sk.jpg
---

Fallout 4 má nový fanúšikovský vykresľovač, ktorý beží na DirectX 12 a pridáva ray tracing, NVIDIA DLSS a výstup HDR10. Projekt sa volá Fallout 4 RT a stojí za ním modder s prezývkou theSchizz92. Wccftech o ňom písal 27. decembra, len pár dní po tom, čo sa na GitHube objavil dekompilovaný kód hry od Bethesdy z roku 2015.

## Prečo je dekompilácia dôležitá

Pri dekompilácii sa z hotového programu znova vytvára čitateľný zdrojový kód. Módy sa doteraz pripájali k hre zvonka. S obnoveným kódom sa dá nanovo zostaviť samotný spustiteľný súbor, a tým sa sprístupnia aj časti enginu, na ktoré bežný mód nedosiahne.

Projekt to využíva na modul, ktorý preberá vykresľovacie príkazy hry pre DirectX 11 a vykonáva ich cez DirectX 12. Engine tak dokáže vykresliť viac objektov, kým ho začne brzdiť procesor.

## Čo nový vykresľovač dokáže

Podľa stránky projektu obsahuje:

- tiene od slnka a lámp počítané cez ray tracing
- jeden odraz nepriameho svetla, takže osvetlené plochy presvetľujú aj okolie
- slnečné lúče cez ray tracing
- odrazy na kovoch, ktoré sú predvolene vypnuté
- DLSS Super Resolution, Ray Reconstruction a NVIDIA Reflex
- výstup HDR10 a opravy pre beh nad 60 snímok za sekundu

Nastavenia pribudnú ako nové riadky priamo v obrazovom menu hry. Ak grafická karta niektorú funkciu nepodporuje, program má prejsť na jednoduchší režim. Bez DirectX 12 použije pôvodné vykresľovanie.

## Údaje o výkone berte s rezervou

Porovnávací obrázok ukazuje 69 FPS v pôvodnej hre a 125 FPS v upravenej. Wccftech to opisuje ako približne dvojnásobnú snímkovú frekvenciu v rovnakých scénach. Podmienky však neboli rovnaké. Originál bežal v natívnom 4K, mód používal DLSS v režime Quality, ktorý počíta obraz v 1440p a zväčšuje ho. Generovanie snímok použité nebolo.

Testovací počítač mal GeForce RTX 5090 a Ryzen 7 9800X3D. Stránka projektu otvorene uvádza, že ide o jediný stroj, na ktorom testovanie prebehlo. Náhradné režimy pre iný hardvér na takom hardvéri zatiaľ nikto nespustil.

## Zatiaľ to nie je mód na jedno kliknutie

Hotová verzia na stiahnutie neexistuje. Úložisko obsahuje iba zdrojový kód bez herných súborov. Na vyskúšanie potrebujete vlastnú legálnu kópiu hry so spustiteľným súborom verzie 1.10.163, 64-bitový Windows 10 alebo 11, grafickú kartu s podporou DXR 1.1 a Visual Studio 2022. DLSS a Reflex vyžadujú kartu NVIDIA RTX.

Modul aj spustiteľný súbor si musíte skompilovať sami. Stránka upozorňuje, že prvé spustenie seká, kým sa pripravia shadery. Veci ako Pip-Boy, VATS a zameriavače musí skontrolovať človek, pretože automatické testy ich nepokrývajú.

Ďalším cieľom je lepší výkon a kvalita vzdialených objektov. Projekt nie je nijako spojený s Bethesdou ani s jej materskou firmou ZeniMax.

## Sleduje to aj iný projekt

Na samostatnom móde s ray tracingom pre Fallout 4, ktorý stavia na NVIDIA RTX Remix, pracuje modder s prezývkou Kim2091. Podľa Wccftechu teraz zvažuje, či prejsť na nový prístup. Pravdepodobnejšie je zatiaľ zotrvanie pri RTX Remixe, dekompilovaný kód však môže pomôcť aj tam, najmä s výkonom.

## Čo to znamená pre vás

Ak sa chcete iba hrať, počkajte. Chýba balík pre bežných hráčov aj testy na kartách strednej triedy. Verzia 1.10.163 je navyše staršia než aktuálne vydanie na Steame. Pred každou zmenou si overte, ktorú verziu potrebujú vaše ostatné módy, a odložte si kópiu pôvodného súboru `Fallout4.exe` aj uložených pozícií.

Zdroje: [Wccftech](https://wccftech.com/fallout-4-decompiled-dx12-dlss-ray-tracing-hdr10/), [Fallout 4 RT na GitHube](https://github.com/theSchizz92/Fallout4-RT)
