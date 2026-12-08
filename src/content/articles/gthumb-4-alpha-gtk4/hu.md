---
title: "Bemutatkozott a gThumb 4.0 GTK4-es alfája"
description: "Az újraírt változat animált WebP- és PNG-támogatást, JXL-exportot és kitakaró szűrőt hoz."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, nyílt forráskód, alkalmazások]
date: 2026-05-03 17:45
---

A gThumb, a Linuxon régóta használt képnézegető és -rendező, a 4.0-s verzió alfa kiadásában GTK4-re és libadwaitára költözött. Az OMG! Ubuntu 2026. május 3-án számolt be az alfáról, és azt írta, hogy az alkalmazás az újratervezés után szinte felismerhetetlen. A kódot Valában is újraírták.

## Új külső

Az átállás a GNOME mai dizájnnyelvéhez igazítja a gThumbot. Az OMG! Ubuntu jobb térközöket és világosabb vizuális hierarchiát említ. A kép tulajdonságait mutató oldalsáv több helyet kapott, a bélyegképsáv ki- és bekapcsolható, és mostantól a bal oldalon van. A képszerkesztő eszközei szöveges címkéket és új ikonokat kaptak, a beállításokat pedig átszervezték.

## Új funkciók

Az alfa több új képességet hoz:

- animált WebP- és PNG-képek támogatása
- exportálás JPEG XL (JXL) formátumba, amely a JPEG-nél jobb tömörítést kínáló újabb képformátum
- cenzúraszűrő, amely a kép egyes részeit pixelesíti vagy elmossa, például arcokat vagy rendszámokat

## Ami egyelőre hiányzik

Néhány régebbi funkció nincs benne az alfában. Ebből a változatból eltűntek a webes albumok, az indexkép-lap, az egyes képek idejének módosítására szolgáló ablak és az ismétlődő képek keresése. Az OMG! Ubuntu szerint ezek a későbbi verziókban visszatérhetnek.

## Hogyan lehet kipróbálni

Az alfa tesztelésre készült, nem mindennapi használatra. Forrásból a Meson fordítórendszerrel építhető, Ubuntun pedig egy nem hivatalos Launchpad PPA-ból telepíthető. Akinek szüksége van a kivett funkciókra, egyelőre maradjon a stabil, GTK3-as verziónál.

## Miért fontos

A GTK3-as alkalmazások a modern GNOME asztalokon is működnek, de egyre inkább kilógnak a GTK4-re és libadwaitára épülő alkalmazások közül. Az elmúlt években sok GNOME- és külső alkalmazás tette meg ezt a lépést. A gThumbot több mint két évtizede fejlesztik, és gyakori választás fotógyűjtemények rendezésére Linuxon, így az átállása azt jelzi, hogy a régóta létező alkalmazások is átveszik az új eszközkészletet. A GNOME-fejlesztéshez tervezett Vala nyelvre való átírás a kód karbantartását is megkönnyítheti.

Erről írt még: [UbuntuHandbook](https://ubuntuhandbook.org/index.php/2026/04/gthumb-gtk4-libadwaita-image-organizer/)

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/05/gthumb-gtk4-port-redesign), 2026. május 3.
