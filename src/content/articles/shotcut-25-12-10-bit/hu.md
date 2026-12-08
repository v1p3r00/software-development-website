---
title: "Teljes 10 bites videóvágást hoz a Shotcut 25.12"
description: "Lineáris színkezelést és jobb hardveres kódolást is kap Linuxon."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Vágószoba egy rádióállomáson"
coverCredit: "Fotó: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-hírek, kreatív eszközök, videókészítés, nyílt forráskód]
date: 2025-12-31 01:45
---

Megjelent a Shotcut 25.12, az ingyenes, nyílt forráskódú videószerkesztő legújabb változata, amely a CPU-s feldolgozási láncba is elhozza a 10 bites támogatást. Az OMG! Ubuntu 2025. december 30-án számolt be a kiadásról. A Shotcut Linuxon, macOS-en és Windowson fut.

## 10 bit a processzoron

Eddig a 10 bites klipekhez a Shotcutban csak GPU-s effekteket vagy néhány egyszerű CPU-s szűrőt lehetett használni, áttűnések és kompozitálás nélkül. A 25.12-es változatban a legtöbb CPU-s szűrő, áttűnés és keverési mód működik 10 és 12 bites forrásokkal. Néhány szűrő a külső könyvtárak korlátai miatt továbbra is 8 biten fut.

## Lineáris színfeldolgozás

A kiadás négy feldolgozási módot hoz: natív 8 bites CPU, natív 10 bites CPU, lineáris 10 bites CPU és egy kísérleti lineáris 10 bites GPU/CPU mód. A fejlesztők szerint a lineáris módok vágásnál és méretezésnél pontosabb eredményt adnak, de lassabbak, a gyorsításukat a következő kiadásra tervezik. A program mostantól csak az aktuális módban működő szűrőket is meg tudja jeleníteni.

## További változások

- Vizuális előbeállítás-böngésző a HTML-generátorhoz, két új előbeállítással ("Chrome" és "Neon Flux")
- NVIDIA NVENC hardveres kódolás képernyőfelvételhez Linuxon, X11 alatt
- mov_text és SSA feliratok kinyerése
- Javított VA-API kódoló az AppImage és Snap csomagokban
- Finomított VP8 és VP9 WebM előbeállítások

A hibajavítások között szerepel a hibás áttűnések, a különleges karaktereket tartalmazó fájlnevek miatti exporthibák és a beágyazott klipek alfa-csatorna gondjainak javítása.

A Shotcut a shotcut.org oldalról tölthető le, Linuxra bináris, AppImage, Flatpak és Snap formában.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2025/12/shotcut-25-12-released-cpu-pipeline-improvements), 2025. december 31.
