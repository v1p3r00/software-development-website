---
title: "Kétmenetes kódolási összeomlásokat javít a HandBrake 1.11.2"
description: "A frissítés a linuxos WebM-et és több kódoló memóriaszivárgását is javítja."
cover: "/images/library/lib-creative-video-edit-2/cover.webp"
coverAlt: "Filmes hallgatók vágnak a munkaállomásaikon"
coverCredit: "Fotó: Faculty of Dramatic Arts in Belgrade / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Editing_Department_of_Faculty_of_Dramatic_Arts_in_Belgrade,_students_work_(1).jpg"
tags: [it-hírek, kreatív eszközök, videókészítés, nyílt forráskód]
date: 2026-06-08 00:15
---

Megjelent a HandBrake 1.11.2, az ingyenes videókonvertáló karbantartási frissítése, amely javítja a kétmenetes kódolás összeomlásait és memóriaszivárgásait, és Linuxon könnyebbé teszi a WebM-fájlok megnyitását. Az OMG! Ubuntu 2026. június 7-én számolt be a kiadásról, amely az 1.11-es stabil sorozatot frissíti.

## Kétmenetes javítások

A kétmenetes kódolás az első menetben elemzi a videót, és ezt az információt a második menetben a bitek hatékonyabb elosztására használja, ami adott fájlméretnél általában jobb minőséget ad. Az 1.11.2 két hibát javít ebben:

- Összeomlás kétmenetes, veszteségmentes x265-ös kódolásnál
- Memóriaszivárgás kétmenetes MPEG-4, MPEG-2, VP9 és FFV1 kódolásnál

## WebM Linuxon

Linuxon a WebM felkerült a HandBrake `.desktop` fájljában támogatott fájltípusok közé. A HandBrake eddig is kezelte a WebM-fájlokat, de most közvetlenül a fájlkezelő jobb gombos menüjéből, a „Megnyitás ezzel: HandBrake” paranccsal nyithatók meg. Apró változás, amely jobban beilleszti az alkalmazást a linuxos asztali környezetekbe.

## Egyéb változások

- Jobb kezelés a nem támogatott előbeállításoknál Windowson és macOS-en
- Javítás a hangsávok automatikus elnevezéséhez Windowson
- Frissített lista az érvényes dither- és kódolókombinációkról
- Javítás a Core Audio AAC 7.1-es csatornaelrendezéséhez
- VobSub feliratpaletta-javítás MP4-fájlokhoz

A kiadás a mellékelt könyvtárakat is frissíti: FFmpeg 8.0.2 és SVT-AV1 4.1.0. Az SVT-AV1 sok eszköz által használt AV1-kódoló, frissítései gyakran gyorsulást és jobb minőséget hoznak.

## Beszerzés

A HandBrake ingyenes és nyílt forrású, Windowson, macOS-en (a mostani buildekhez Apple Silicon kell) és Linuxon fut. A frissítés a [GitHub kiadási oldaláról](https://github.com/HandBrake/HandBrake/releases/latest) vagy a HandBrake weboldaláról tölthető le. Linuxon a Flathubos változat napokon belül megkapja.

Az Ubuntu 26.04 LTS saját tárolóiban az 1.11.1-es verzió van. Az OMG! Ubuntu azt tanácsolja, hogy aki az App Centerből telepíti a HandBrake-et, a deb csomagot válassza a nem hivatalos Snap helyett, amelyet 2019 óta nem frissítettek.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/handbrake-update-open-webm-linux), 2026. június 7.
