---
title: "Tenyérnyi, billentyűzetes Linux-gép a TypixDeck Pro"
description: "A zsebgép Raspberry Pi-alapú, érintőképernyője és fizikai billentyűzete van."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Háttérvilágítású laptop-billentyűzet"
coverCredit: "Fotó: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-hírek, hardver, kütyük, linux]
date: 2026-12-04 17:15
---

A TypixNode közösségi finanszírozással gyűjt a TypixDeck Pro nevű, tenyérnyi Linux számítógépre, amelyben fizikai billentyűzet és cserélhető Raspberry Pi Compute Module van. A Kickstarter kampány december 24-ig tart, és már túllépte az 5000 dolláros célt. A gépről a New Atlas írt 2026. december 4-én.

A New Atlas szerint az okostelefonok sok mindenre jók, de érintőképernyőn Linux parancsokat gépelni nem nagy élvezet. A TypixDeck Pro azoknak készül, akik valódi terminált szeretnének a zsebükben, olyan eszközökkel, mint a Python, a Git és az SSH.

https://www.kickstarter.com/projects/typixnode/typixdeck-a-palm-sized-linux-computer/

## Hardver

A ház CNC-vel megmunkált alumínium. Maga a számítógép egy Raspberry Pi Compute Module foglalatban ül, amely a CM4-et és a CM5-öt, adapterrel pedig a CM0-t is fogadja. A CM0 és a CM4 passzív hűtést kap. A CM5-höz külön ház és opcionális ventilátor még fejlesztés alatt áll.

A kijelző 3,2 hüvelykes kapacitív érintőképernyő, 1024 x 768 pixeles felbontással. Alatta 61 háttérvilágított billentyű van. A billentyűzet a nyílt forrású QMK firmware-t futtatja, Shift, Fn és Sym rétegekkel és külön gyorsbillentyűkkel.

Egy ESP32-S3 chip felel az energiagazdálkodásért, és már a Linux indulása előtt meg tudja mutatni az akkumulátor állapotát. Tárolónak M.2 2230 NVMe foglalat vagy microSD kártya szolgál. Csatlakozók: micro-HDMI, két USB-A, három USB-C a tápellátáshoz, adatátvitelhez és hibakereséshez, fejhallgató-csatlakozó és CSI csatlakozó opcionális kamerához. Az akkumulátor beépített, de kapacitását, a gép súlyát és méretét a New Atlas nem közli.

A TypixNode azt ígéri, hogy közzéteszi a kapcsolási rajzokat, a tervfájlokat és a firmware-t.

## Ár és kockázat

A Compute Module és tároló nélküli alapváltozat a korai szinten 359, utána 389 dollár. A CM4-et 1 GB RAM-mal és 32 GB-os microSD kártyával tartalmazó csomag 439 dollár. A szállítás a hirdetés szerint világszerte elérhető, szállítási dátumot azonban a New Atlas nem említ.

Ez a TypixNode első Kickstarter kampánya. A cég működő prototípusokat mutatott, de a New Atlas szerint még nem bizonyította, hogy egy terméket végig tud vinni a gyártáson. Mint minden közösségi finanszírozásnál, a támogatók egy projektet finanszíroznak, nem kész terméket vásárolnak.

Forrás: [New Atlas](https://newatlas.com/computers/typixdeck-pro-pocket-linux-computer/), 2026. december 4.
