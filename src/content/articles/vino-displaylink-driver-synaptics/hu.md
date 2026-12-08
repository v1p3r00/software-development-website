---
title: "Visszatért a visszafejtett DisplayLink-driver a Synaptics jogi fenyegetése ellenére"
description: "A Rustban írt Vino driver néhány kódrész eltávolításával újra elérhető. A fejlesztő vitatja a Synaptics szabadalmi igényeit."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Elektronikus áramköri lap közelről"
coverCredit: "Fotó: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-hírek, biztonság, visszafejtés, linux]
date: 2026-12-05 23:15
---

Ismét elérhető a Vino, a DisplayLink USB-dokkolókhoz készült, visszafejtéssel írt nyílt forráskódú Linux-meghajtó, néhány kódrész kitakarásával. Fejlesztője, Mike Lothian most megtámadja azokat a szabadalmi igényeket, amelyekkel a DisplayLinket birtokló Synaptics le akarta állítani a projektet. A Phoronix 2026. december 5-én írt a visszatérésről.

## Mi a Vino

A DisplayLink chipek rengeteg USB-dokkolóban és átalakítóban vannak. A számítógép tömöríti a képet, a dokkolóban lévő chip pedig kibontja egy HDMI- vagy DisplayPort-kijelző számára. Linuxon a DisplayLink-támogatás zárt forráskódú szoftverből és egy EVDI nevű nyílt kernelmodulból áll. A Rustban, a Claude Code nevű AI-kódolóeszköz segítségével írt Vino mindkettőt kiváltotta volna, és Lothian remélte, hogy egyszer a fő kernelbe is bekerülhet. Először 2026 júniusában küldte el a kernel levelezőlistájára, a 3-as verzió augusztus 26-án következett.

## A jogi vita

Az It's FOSS szerint a Synaptics egyik munkatársa júliusban azt írta, hogy az EVDI Rustban való újraírása nem gond. A protokoll és a kodek viszont igen, mert a cég szerint ezekre szabadalmai vonatkoznak. Augusztus 17-én a Synaptics felszólító levelet küldött, amelyben a fejlesztés leállítását és a beküldött kód visszavonását kérte. A melléklet több mint 125 szabadalmat sorolt fel anélkül, hogy megmondta volna, melyik vonatkozik a kódra. A későbbi levelek szerint a cég 25 000 dollárt követelne az igénytáblázatok elkészítéséért, hetente emelkedő összeggel, és sem licencet, sem perlési lemondást nem adna.

Az igénytáblázatok két brit szabadalomra hivatkoznak, a GB2484736-ra és a GB2485613-ra. Az első a tömörített képadat általános átviteli csatornán, például USB-n történő küldését fedi le. A második egy olyan kijelzővezérlőt, amely fogadja ezt az adatot, képpufferben tárolja és kibontja.

## Lothian válasza

A Synapticsnak írt legutóbbi, a levelezőlistára is elküldött üzenetében Lothian arra kérte a céget, hogy gondolja át az álláspontját, mielőtt ő megtámadja a szabadalmakat. Írásos vállalást kér, például jogdíjmentes licencet vagy perlési lemondást, amely a Vinóra és a felhasználóira is vonatkozik. Érvelése szerint egy hobbifejlesztő nyílt meghajtójának engedése sokkal kevesebbe kerül a cégnek. Szerinte az emelkedő fizetési követelés az Egyesült Királyságban nem jogszerű és nem érvényesíthető.

Ha a Synaptics december 18-ig, péntekig nem válaszol, Lothian mindkét szabadalmat megtámadja a brit szellemi tulajdoni hivatalnál. Az ügy azt is megmutatja, meddig mehet el egy hardvergyártó a chipjeihez írt független meghajtók ellen.

Erről írt még az [It's FOSS](https://itsfoss.com/news/synaptics-vino-fiasco/).

Forrás: [Phoronix](https://www.phoronix.com/news/Vino-Driver-Redacted-Back), 2026. december 5.
