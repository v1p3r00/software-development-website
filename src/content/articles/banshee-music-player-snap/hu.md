---
title: "Snap-csomagként tér vissza a Banshee zenelejátszó"
description: "Alan Pope a 2014-es Banshee 2.6.2-t, az utolsó stabil kiadást csomagolta be."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, nyílt forráskód, hang]
date: 2026-09-25 19:45
---

Visszatért Snap csomagként a Banshee, a zenelejátszó, amely 2011-ben és 2012-ben az Ubuntu alapértelmezett zenei alkalmazása volt. Alan Pope fejlesztő, ismertebb nevén popey becsomagolta a régi Banshee 2.6.2-t, hogy a mai Ubuntu kiadásokon is fusson. Az OMG! Ubuntu 2026. szeptember 25-én számolt be a csomagról.

## Mi ez a Snap

A Snap a Banshee 2.6.2-t futtatja, a 2014-es utolsó stabil kiadást. A Snap Store leírása szerint a build kompatibilitási javításokat tartalmaz és egyes online szolgáltatásokat visszaállít, de figyelmeztet, hogy nem minden régi szolgáltatás működik. Ez nem a projekt hivatalos folytatása. Az OMG! Ubuntu szerint inkább újraélesztett holttest, mint reinkarnáció.

## Mi működik és mi nem

Az OMG! Ubuntu tesztjében, Ubuntu 26.04 LTS-en a Banshee gyorsan betöltött egy zenei mappát, és minden kipróbált formátumot lejátszott. Az albumborítók helyesen jelentek meg, az MPRIS és a médiabillentyűk működtek, és megjelent az eredeti tálcaikon is.

Néhány funkció nem működik. A Last.fm bejelentkezés Could not launch URL hibával leáll, és a videólejátszás sem megy. Külső meghajtóról olvasáshoz a Snapnek külön engedély kell a `sudo snap connect banshee:removable-media` paranccsal. A Banshee GTK2 alkalmazás, ezért felülete rosszul skálázódik tört skálázással a modern kijelzőkön, és a 2014-es hibák is megmaradtak.

## Egy kis történelem

A Banshee 2011-ben váltotta a Rhythmboxot az Ubuntu alapértelmezett zenelejátszójaként. Monóban írták, a Microsoft .NET egyes részeinek nyílt forráskódú újraírásában, amelyet Miguel de Icaza hozott létre. Az Ubuntu később a lemezhely és a Mono függőségek miatt kivette a Banshee-t, a gBrainyt és a Tomboyt az alaptelepítésből, és visszatért a Rhythmbox. A Debian 2018-ban eltávolította a Banshee-t a tárolóiból, mert elavult könyvtárakra épült. 2024-ben a Microsoft a Mono gondozását átadta a Wine projektnek.

## Telepítés

A Banshee megtalálható az Ubuntu App Centerben keresve, vagy telepíthető a `sudo snap install banshee` paranccsal. A Core22 futtatókörnyezetet igényli, amely automatikusan települ, ahol hiányzik, például az Ubuntu 26.04 LTS-en.

## Miért fontos

A legtöbb felhasználónak a Banshee inkább nosztalgia, mint napi lejátszó, és a modern alternatívákat jobban karbantartják. A csomag viszont megmutatja, hogyan tarthatják életben a Snap és hasonló formátumok a régi asztali szoftvereket jóval azután is, hogy a disztribúciók kivették őket, a függőségeiket pedig magukba csomagolják.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/banshee-music-player-snap-ubuntu), 2026. szeptember 25.
