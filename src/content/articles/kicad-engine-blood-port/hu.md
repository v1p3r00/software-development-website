---
title: "Kísérleti jelleggel átírták a KiCad motorját az új Blood nyelvre"
description: "A BackplaneWorks a KiCad kapcsolási rajzos és nyáktervező motorját ültette át a napokkal korábban megnyitott Blood nyelvre. A rendes KiCadet ne töröld le."
cover: "/images/library/lib-maker-cnc/cover.webp"
coverAlt: "Kis CNC gép áramköri lapot mar"
coverCredit: "Fotó: Psychlist1972 / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:CNC_PCB_Milling_Machine.jpg"
tags: [it-hírek, open-source, maker]
date: 2026-12-28 07:02
image: /articles/kicad-engine-blood-port/share-hu.jpg
---

Egy BackplaneWorks nevű csapat kísérleti változatot tett közzé a KiCad motorjából, vagyis a népszerű nyílt forráskódú nyomtatott áramköri tervezőprogram belsejéből. A KiCad Blood december 25-én jelent meg a GitHubon, írja a Notebookcheck. A kapcsolási rajzot és a nyákot kezelő részeket C++-ról Bloodra írták át. Ennek a programozási nyelvnek a fordítója mindössze három nappal korábban vált nyilvánossá.

## Mit tud a port

A KiCad több részből áll. Az Eeschema a kapcsolási rajzért felel, a Pcbnew magáért a panelért. A KiCad Blood mindkettő motorját tartalmazza, és új asztali szerkesztőt is ad hozzá, amely Rust nyelven, a GPUI keretrendszerrel készült.

A Notebookcheck szerint az első verzió ezeket tudja:

- megnyitja és elmenti a KiCad 10 fájljait, és csak azt írja át, amit szerkesztettél
- lefuttatja az elektromos (ERC) és a tervezési szabályok ellenőrzését (DRC)
- elkészíti a gyártáshoz szükséges Gerber- és Excellon-fájlokat
- a KiCad programozói felületén, az IPC API-n keresztül is fogad parancsokat
- beolvassa az Altium, az Eagle, az EasyEDA és az Allegro terveit

## Mi nincs még kész

A fejlesztők részlegesnek jelölik a DRC-t, az interaktív huzalozót és az asztali szerkesztőt. Az ODB++ exportot a program alapból megtagadja. Ha egy parancs hiányzik, egy beállítással továbbadható egy valódi KiCad-telepítésnek.

Maguk a készítők is azt tanácsolják, hogy tartsd meg a rendes KiCadet, és minden gyártási fájlt vess össze az ott készülttel. Ez józan tanács, mert egy hibás Gerber-fájl sokszor csak akkor derül ki, amikor megérkezik a kész panel.

Kísérleti csomag van x86-64-es Linuxra és Windowsra, valamint Apple-chipes Macre. Az asztali szerkesztőt forráskódból kell lefordítani. A kód GPL 3.0 vagy újabb licencű, a projekt pedig nem része a KiCadnek, és a KiCad nem is támogatja.

## Mi az a Blood

A Blood az Anomalytól származik, attól a cégtől, amely az OpenCode programozó asszisztenst fejleszti. Rendszerprogramozási nyelv, tehát hasonló feladatokra szánják, mint a C++-t és a Rustot. A Linuxiac leírása szerint már fordításkor ellenőrzi a memóriabiztonságot, nem használ szemétgyűjtőt, és MIT-licenccel érhető el.

Egyelőre pre-alfa, vagyis nagyon korai állapotban van. A fejlesztők nem ígérik, hogy a ma írt kód az 1.0 előtti későbbi verziókkal is működik. Azt is elismerik, hogy az ellenőrző még átenged néhány nem biztonságos programot, és arra kérnek mindenkit, hogy a nem auditált titkosító kódot éles rendszerben ne használja.

Egy KiCad méretű projekt ezért a nyelvnek is próba. Azt megmutatja, hogy a Blood elbír egy nagy, meglévő programmal, azt viszont még nem, hogy az eredmény megbízható.

## AI-ügynököknek is készült

Ugyanez a motor hajtja a Backplane nevű munkakörnyezetet, amelyben AI-ügynökök, például a Claude Code vagy a Codex szerkeszthetnek KiCad-projekteket és gépészeti CAD-fájlokat. A Backplane MIT-licencű. Ez részben a célt is megmagyarázza: az ügynöknek olyan motor kell, amelyet ablakok kattintgatása nélkül, parancsokkal lehet irányítani.

## Mit jelent ez neked

Ha hobbiból vagy munkából tervezel paneleket, nincs okod váltani. Amit le is akarsz gyártatni, azt továbbra is a rendes KiCadben készítsd.

A portot akkor érdemes kipróbálnod, ha érdekelnek az új programozási nyelvek vagy a paneltervezés automatizálása. Dolgozz a projekted másolatán, futtasd le a DRC-t az eredeti KiCadben is, és rendelés előtt hasonlítsd össze a Gerber-fájlokat egy nézőprogramban.

Források: [Notebookcheck](https://www.notebookcheck.net/KiCad-s-PCB-and-schematic-engine-gets-an-experimental-port-to-the-new-Blood-language-with-a-Rust-desktop-editor.1488768.0.html), [Linuxiac](https://linuxiac.com/opencode-developers-unveil-blood-a-new-systems-programming-language/)
