---
title: "XNULinux spúšťa pracovné prostredie macOS na Linuxe bez virtuálky"
description: "Experimentálny projekt načíta jadro Apple XNU ako modul v jadre Linuxu. Vyskúšať sa to zatiaľ nedá ľahko."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Detail elektronickej dosky plošných spojov"
coverCredit: "Foto: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-správy, bezpečnosť, reverzné inžinierstvo, linux]
date: 2026-11-26 05:15
---

Nový open-source projekt XNULinux načítava jadro XNU od Apple ako modul v jadre Linuxu, takže pracovné prostredie macOS môže bežať natívne na Linuxe. O vysoko experimentálnom projekte informoval web OMG! Ubuntu 26. novembra 2026 v článku s podpisom Joey Sneddon, potom čo si ho všimol OS X Daily.

## Ako to funguje

Projekt je na GitHube pod menom Heyang Zhou. Otvorený zdrojový kód jadra XNU od Apple zostaví ako modul jadra Linuxu (xnu.ko) a načíta ho do neupraveného jadra Linuxu pre ARM64. Druhý modul fki.ko oba systémy prepája a dáva strane macOS pamäť, čas procesora a prístup k sieti. Podľa článku nejde o vrstvu kompatibility ako Wine a nepoužíva virtualizáciu ani hypervízor. Procesy macOS bežia vedľa linuxových na tom istom procesore.

## Čo funguje

Finder a Safari bežia a sieť funguje. Podpora GPU nie je hotová, takže grafiku vykresľuje procesor. Zo strany macOS sa dá pripojiť k linuxovému hostiteľovi cez SSH, inak však oba systémy prepojené nie sú a aplikácie jednej strany sa na druhej nezobrazujú.

## Čo potrebuje

XNULinux funguje len na hardvéri ARM64, nie na počítačoch s Intel alebo AMD. Testovaný bol na NVIDIA DGX Spark, ktorý sa dodáva so systémom založeným na Ubuntu 24.04 LTS. Potrebuje aspoň 16 GB RAM a jadro Linuxu so 4 KB stránkami pamäte. Používateľ potrebuje aj vlastnú inštaláciu macOS 27 a prístup k Macu s Xcode. Inštalátor ani jednoduchý skript nie je, takže dnes sa nedá jednoducho stiahnuť a spustiť.

## Výhrady

Aby macOS bežal, projekt niektoré jeho bezpečnostné funkcie záplatuje alebo zmierňuje, čo autor projektu označuje za dočasné riešenie. Licenčné podmienky Apple povoľujú macOS len na hardvéri Apple, čo obmedzuje legálne použitie na iných strojoch. Sneddon pochybuje, že z projektu bude praktický nástroj, no podľa článku by mohol oživiť komunitu hackintosh, ktorá slabne od prechodu Apple na vlastné čipy ARM. Ako technický experiment ukazuje, koľko z macOS závisí od XNU a ako málo od hardvéru, na ktorom zvyčajne beží.

Písali o tom aj [XNULinux na GitHube](https://github.com/AFK-surf/xnulinux/).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/xnulinux-runs-mac-desktop-on-linux-natively), 26. novembra 2026
