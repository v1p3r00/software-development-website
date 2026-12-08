---
title: "Gyorsítják az Intel Alchemist grafikát Linuxon az új Mesa-javítások"
description: "A Mesa 26.1 tizennyolc javítása a DG2 GPU-k képhibáit is orvosolja."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, videókártyák, nyílt forráskód]
date: 2026-01-28 14:45
---

A Mesa, a Linuxon használt nyílt forráskódú grafikus illesztőprogram-csomag új javításai egyes játékokat drámaian felgyorsíthatnak az Intel Arc Alchemist videókártyáin és a Meteor Lake integrált grafikáján. A Wccftech 2026. január 28-án a Phoronixra hivatkozva arról írt, hogy az egyik teszt 260 százalékos teljesítménynövekedést mutatott. A változtatások a Mesa 26.1-be kerültek be.

## Mit változtatnak a javítások

Francisco Jerez, az Intel nyílt forráskódú grafikus illesztőprogram-csapatának mérnöke 18 javításból álló sorozatot küldött be. Ezek részleges feloldást vezetnek be a HiZ-CCS felületekhez, amely az Intel GPU-k mélységi pufferekhez használt tömörített formátuma. Eddig a Mesa a teljes mélységi puffert feloldotta, amikor egy játéknak mélységi adatot kellett olvasnia. A javításokkal csak azokat a területeket oldja fel, amelyekre a feladatnak ténylegesen szüksége van.

Így a HiZ és a CCS tömörítés aktív marad a mélységi adatok mintavételezése közben. A beszámoló szerint ez megszünteti a képhibákat, és csökkenti a memóriaforgalmat, amely gyakran korlátozza a GPU teljesítményét.

## A 260 százalék

A kiemelt szám egyetlen tesztből származik. A Phoronix és a Wccftech által idézett adatok szerint egy DirectX 11 alatt, 4K felbontáson, ultra beállításokkal futó NBA 2K23-felvétel teljesítménye 260 százalékkal javult a Gfx12.5 architektúrájú hardvereken. A Gfx12.5 az Alchemist GPU-k és a Meteor Lake grafikus architektúrája.

Csak egy játékot vizsgáltak, így nem világos, mennyit nyernek más címek. A Wccftech szerint a régebbi Intel-hardverek is gyorsulhatnak hasonló helyzetekben. A javulás csak Linuxra vonatkozik, mert Windowson nem a Mesa fut.

## Hosszú út

A Phoronix szerint a javítássorozaton 2024 szeptembere óta dolgoztak, vagyis több mint egy évvel a beolvasztás előtt kezdődött a munka. A beolvasztási kérelem nyilvánosan elérhető a freedesktop.org GitLabján, ahol a Mesát fejlesztik.

Erről írt még: [Phoronix](https://www.phoronix.com/news/Intel-DG2-MTL-Whopping-260p)

Forrás: [Wccftech](https://wccftech.com/new-mesa-linux-patches-reportedly-deliver-up-to-260-performance-boost-on-intel-alchemist-graphics/), 2026. január 28.
