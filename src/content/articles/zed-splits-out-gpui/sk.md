---
title: "Zed presúva svoj GPU-akcelerovaný Rust UI framework GPUI do samostatného repozitára pod licenciou Apache 2.0"
description: "Tím editora Zed oddelil GPUI od kódu editora, vydal novú verziu na crates.io a začal rokovať o spoločnej správe frameworku s ďalšími firmami."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, open source, programovanie]
date: 2026-12-11 07:10
image: /articles/zed-splits-out-gpui/share-sk.jpg
---

Spoločnosť Zed Industries, ktorá vyvíja editor kódu Zed, vyčlenila GPUI, teda framework používateľského rozhrania v jazyku Rust, ktorý vykresľuje každý pixel editora, z kódovej základne Zedu do samostatného Git repozitára. Zmenu oznámil spoluzakladateľ Nathan Sobo na blogu Zedu v stredu 9. decembra. Spolu s ňou vyšla na crates.io nová verzia GPUI, publikovaná už z nového repozitára. Framework je dostupný pod licenciou Apache 2.0.

GPUI doteraz žil v hlavnom repozitári Zedu. Kto ho chcel použiť vo vlastnej aplikácii, musel ho sťahovať odtiaľ a sledovať zmeny, ktoré určovali najmä potreby editora. Novým domovom je github.com/zed-industries/gpui, dokumentácia a ukážky aplikácií postavených na frameworku sú na stránke gpui.rs.

## Čo je GPUI

GPUI je UI framework napísaný v Ruste, ktorý na vykresľovanie využíva grafický procesor. Podľa Soba organizuje aplikáciu podobne ako herný engine: dáta posiela GPU shaderom namiesto toho, aby sa spoliehal na klasickú sadu widgetov. Framework vytvoril od nuly Sobo spolu so spoluzakladateľom Antoniom pre potreby Zedu a editor ním od začiatku vykresľuje celé rozhranie.

Portál Phoronix, ktorý o oddelení informoval v ten istý deň, uvádza, že GPUI sa používal aj mimo Zedu ešte pred týmto krokom. Stavajú na ňom napríklad open source projekty GitComet, OpenLogi a Quiet.md. Na GPUI beží aj novší produkt firmy Zed s názvom Delta.

## Prečo sa GPUI oddelil

Sobo uvádza tri dôvody. Prvým je, že Delta potrebovala od frameworku viac než editor. Jej webová verzia si vyžiadala port GPUI do WebAssembly, aby rovnaký kód v Ruste bežal aj v karte prehliadača. Druhým dôvodom je, že čoraz viac tímov si na vývoj aplikácií vyberá Rust, a podľa Soba AI agenti na programovanie znížili náročnosť učenia sa tohto jazyka, pretože už v ňom píšu dobre. Tretím dôvodom sú opakované žiadosti externých vývojárov o samostatný repozitár. „Čím viac ľudí stavia na GPUI, tým častejšie počujeme tú istú požiadavku“ (The more people build on GPUI, the more often we hear the same request), napísal Sobo.

Samostatný repozitár uľahčuje používanie GPUI ako závislosti, sledovanie jeho histórie aj prispievanie bez nutnosti prechádzať kód editora. Zed aj Delta teraz preberajú GPUI z nového repozitára rovnako ako ktorákoľvek iná aplikácia. Repozitár obsahuje aj súbor AGENTS.md a skills určené pre AI agentov.

## Ako bude projekt fungovať

Jadro GPUI naďalej spravuje Zed a ponecháva si právo zlučovať zmeny, keďže od frameworku denne závisia jeho vlastné produkty. Opravy chýb, dokumentácia, príklady a výkonnostné vylepšenia podložené meraniami sú vítané kedykoľvek. Nové funkcie jadra by mali začať diskusiou ešte pred väčšou prácou. Knižnice postavené na GPUI, napríklad sady komponentov, grafy či témy, môžu zostať v repozitároch svojich autorov a Zed ich bude predstavovať na gpui.rs.

Sobo zároveň naznačil, že súčasné usporiadanie nie je trvalé. „Nechcem, aby bol Zed navždy jediným správcom GPUI“ (I don't want Zed to be the only steward of GPUI forever), napísal. Firma začala rokovania so spoločnosťami, ktoré GPUI používajú, o zdieľaní zodpovednosti. Podľa Soba sa o framework najlepšie postarajú tí, ktorým sa pri jeho chybe pokazia aj vlastné aplikácie.

Zed plánuje sprístupniť aj internú infraštruktúru na spoluprácu, ktorú vybudoval pre vlastnú prácu, verejným projektom pod názvom delta.dev.

## Čo to znamená pre vašu firmu

Tímy, ktoré v Ruste vyvíjajú desktopový softvér, majú stále obmedzený výber UI nástrojov a GPUI bol doteraz naviazaný na jediný produkt. Samostatný repozitár s licenciou Apache a vlastnými vydaniami z neho robí reálnejšiu možnosť pre komerčné aplikácie a plán zdieľanej správy znižuje riziko závislosti od jednej firmy. Framework je však stále mladý a jadro riadi Zed, preto sa pred nasadením v produkte oplatí overiť stabilitu API a tempo vydávania nových verzií.

Zdroj: [Zed blog](https://zed.dev/blog/gpui-own-repository), [Phoronix](https://www.phoronix.com/news/Zed-Splits-Out-GPUI)
