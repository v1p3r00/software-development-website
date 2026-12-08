---
title: "Steam Snap pre Arm64 je v stabilnom kanáli"
description: "Klienta Steam pre x86 spúšťa cez emulátor FEX."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, linux, hry, distribúcie]
date: 2026-06-02 23:15
---

Steam Snap od Canonicalu pre počítače Arm64 sa dostal do stabilného kanála. OMG! Ubuntu 2. júna 2026 informoval, že balík, prvýkrát ohlásený v januári, umožňuje majiteľom linuxových strojov s procesormi Arm nainštalovať a spustiť Steam jediným príkazom.

## Ako to funguje

Valve na svojom webe neponúka natívneho linuxového klienta pre procesory Arm. Snap od Canonicalu to obchádza tak, že bežnú x86 verziu Steamu spúšťa cez FEX, emulátor prekladajúci x86 kód pre procesory Arm. Hry kúpené na Steame sú tiež prevažne x86 programy, takže bežia cez tú istú prekladovú vrstvu. OMG! Ubuntu poznamenáva, že Valve v apríli potichu začal zverejňovať linuxové zostavenia Steamu pre Arm, no hlavný web na ne neodkazuje.

## Nové nastavenia

Stabilné vydanie sprístupňuje nastavenia FEX vrátane prepínačov pre „thunking“. Thunking presmeruje niektoré volania knižníc, napríklad grafické, na natívny kód Arm namiesto emulácie, čo môže zlepšiť výkon. Predvolene je vypnutý. Podľa Canonicalu (Mitchell Augustin) jeho účinok výrazne závisí od hry a platformy a Canonical ho interne testoval na zariadeniach DGX Spark a Snapdragon X Elite.

## Testovaný hardvér a výkon

Canonical testoval Snap na NVIDIA DGX Spark, doske Radxa Orion O6 a notebooku Lenovo ThinkPad X13s. Pri mnohých populárnych hrách hlási solídny výkon. OMG! Ubuntu varuje pred očakávaním zázrakov, najmä na starších alebo úsporných zariadeniach Arm, napríklad jednodoskových počítačoch. Nie každá hra a platforma pobeží plynulo či spoľahlivo.

Stabilný kanál sa pravidelne aktualizuje. Kto chce novšie zostavenia skôr, môže prejsť na kanál edge alebo release candidate na úkor stability.

## Inštalácia

Používatelia môžu v App Center vyhľadať „Steam“ alebo spustiť `sudo snap install steam`, potom sa prihlásiť a sťahovať hry ako na každom inom PC. Canonical opisuje Snap ako neoficiálny projekt bez záruky, ktorý udržiava Canonical, nie Valve. Problémy možno hlásiť na stránke projektu na GitHube.

## Prečo na tom záleží

Procesory Arm prenikajú do notebookov a stolných počítačov, od čipov Qualcomm Snapdragon X po vlastné platformy Arm od NVIDIA. Hranie bolo jednou zo slabých stránok Linuxu na Arm, pretože takmer všetky hry pre PC sú stavané pre x86. Funkčný balík Steam je prvým krokom k tomu, aby boli tieto stroje použiteľné aj na hry, a vlastné zostavenia Valve pre Arm naznačujú, že môže prísť širšia podpora.

[Oznámenie](https://discourse.ubuntu.com/t/canonical-s-steam-snap-is-now-stable-on-arm64/83664) Canonicalu prináša viac podrobností.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/steam-arm64-snap-stable), 2. júna 2026
