---
title: "Szintaxiskiemelést kapott a Microsoft nyílt forrású Edit 2.0 terminálos szerkesztője"
description: "A kiadás a reguláris kifejezéses keresést és cserét is javítja, és új szerkesztési billentyűparancsokat hoz."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Fejlesztők laptopokon dolgoznak egy hackathonon"
coverCredit: "Fotó: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-hírek, linux, nyílt forráskód, fejlesztés]
date: 2026-09-18 02:15
---

A Microsoft kiadta az Edit 2.0-s verzióját. Ez a cég kis méretű, nyílt forráskódú szövegszerkesztője parancssorhoz. A legfontosabb újdonság a szintaxiskiemelés nagyjából 20 nyelvhez. A kiadás javítja a keresést és cserét, és új szerkesztési billentyűparancsokat is hoz. Az OMG! Ubuntu 2026. szeptember 17-én közölte a cikkét, és másnap frissítette.

## Mi az Edit

Az Edit kis méretű, több platformon futó szövegszerkesztő a terminálhoz. VS Code-stílusú billentyűparancsokat használ, támogatja az egeret, kezeli az LF és a CRLF sorvégeket, és egyszerre több fájlt is meg tud nyitni. A Microsoft 2025-ben tette nyílt forráskódúvá, a régi MS-DOS szerkesztő modern utódjaként. Rust nyelven íródott.

## Szintaxiskiemelés

Az Edit 2.0 kiemeli a C, C++, C#, F#, Go, Java, JavaScript, JSON, Lua, Markdown, Odin, PowerShell, Python, Ruby, Rust, shell szkript, TOML, XML és YAML kódot. A kiadási jegyzék szerint a funkció csak körülbelül 40 KB-tal növeli a program méretét, és másodpercenként több mint 100 MB szöveget dolgoz fel, így nem lassítja azt az eszközt, amelynek azonnal el kell indulnia.

## Szerkesztés és keresés

A keresés és csere mostantól a talált szöveget is fel tudja használni a cserében. Új billentyűparancsokkal az Alt+Fel és Alt+Le sorokat mozgat, a Tab és Shift+Tab behúzza vagy kihúzza a kijelölést, a Ctrl+L pedig kijelöli az aktuális sort.

Kisebb változások: a kijelölésen belül láthatók a szóközök, a terminál címsorában pont jelzi a mentetlen módosításokat, mappa megnyitásakor fájlválasztó jelenik meg, ebben természetes rendezés működik, mentéskor pedig a hiányzó szülőmappák automatikusan létrejönnek. Megjelent a settings.json fájl első támogatása is, egyelőre csak a fájltípus-társításokhoz (`files.associations`).

## Fordítás és telepítés

Az Edit fordításához mostantól Rust 1.93 vagy újabb kell, a korábbi verziókhoz nightly fordító kellett. A GitHub-tároló snapcraft.yaml fájlt is kapott.

Ubuntun az Edit nem hivatalos snap csomagként érhető el, amelyet a Canonicalnál dolgozó Aaron Prisk tart karban. Telepítése: `sudo snap install msedit --classic`, indítása az `msedit` paranccsal. A teljes kiadási jegyzék a [GitHubon](https://github.com/microsoft/edit/releases/tag/v2.0.0) olvasható.

## Miért fontos

Az Edit ugyanazt az egyszerű terminálos szerkesztőt adja Windows, macOS és Linux alatt, a VS Code-ból már ismert billentyűparancsokkal. Akinek a Vim vagy az Emacs túl bonyolult, a nano pedig túl kevés, annak a szintaxiskiemelés volt a fő hiányzó elem. A 2.0-s verzióval az Edit gyakorlatibb választás a konfigurációs fájlok és szkriptek gyors szerkesztéséhez.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/microsoft-edit-2-0-update), 2026. szeptember 18.
