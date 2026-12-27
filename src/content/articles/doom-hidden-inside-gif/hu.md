---
title: "Egy DOOM-os GIF-ben apró Linux rejtőzik, amelyen maga a játék is elindul"
description: "ProgrammingAllar egy GIF-be és egy PNG-be csomagolta a DOOM-ot és egy kis linuxos virtuális gépet. Ha a képet .html-re nevezed át, a böngészőben elindul."
cover: "/images/library/lib-retro-computer-2/cover.webp"
coverAlt: "ZX Spectrum otthoni számítógép kiegészítőkkel"
coverCredit: "Fotó: Marcin Wichary from San Francisco, U.S.A. / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ZX_Spectrum_and_peripherals_(2190356060).jpg"
tags: [it-hírek, maker, doom, linux]
date: 2026-12-27 07:11
image: /articles/doom-hidden-inside-gif/share-hu.jpg
---

Egy ProgrammingAllar néven ismert fejlesztő hétköznapi képfájlokba rejtette a DOOM-ot és egy kis Linux rendszert. Két változat készült, egy animált GIF és egy PNG. Mindkettő rendes képként nyílik meg, ugyanaz a fájl azonban virtuális gépet is el tud indítani. A projektről december 26-án írt a Hackaday.

A rendszer neve Dope OS. A projekt oldala szerint ez egy saját fejlesztésű virtuális gépben futó Linux, egyetlen fájlban.

## Egy fájl, több szerepben

A trükk a fájlnévben van. Ha a kép kiterjesztését .html-re cseréled, a böngésző weboldalként kezeli, és elindítja a rendszert. Ha .zip lesz belőle, ki lehet csomagolni. A .dmg végződéssel pedig lemezképként csatolható, ez a macOS által használt formátum.

Ez azért működik, mert a programok a fájl más-más részén keresik a saját adataikat, a többit pedig általában figyelmen kívül hagyják. A képnézegető megmutatja a képet, és nem foglalkozik azzal, mi van még mellette. Az egyszerre több formátumban érvényes fájlokat gyakran poliglottnak nevezik.

A tartalomhoz képest a méret szerény. A GIF 6,4 MB, a PNG 4,1 MB. A Hackaday arra is felhívja a figyelmet, hogy a rendszer /bin mappájában egy parancssor is van, és abban a DOOM-nál többet találsz.

## A kép önmagát ellenőrzi

A Dope OS kiszámolja a saját SHA-256 értékét, ami egyfajta digitális ujjlenyomat. Egy ellenőrző érték a képen is olvasható, így össze tudod vetni a kettőt, és kiderül, módosította-e valaki a fájlt.

A Hackaday egyik hozzászólója, jpa gyenge pontot talált. A képre írt érték csak 48 bites. Szerinte ez elég rövid ahhoz, hogy valaki kellő számítási kapacitással egyező értékű másik fájlt készítsen. Az ellenőrzés tehát ötletes részlet, komoly védelmet viszont nem ad.

## Régi ötlet új formában

A Hackaday korábban is írt hasonló kísérletekről. 2018-ban egy olyan twitteres képet mutatott be, amely ZIP-archívumban Shakespeare műveit tartalmazta, 2025-ben pedig egy hat formátumban működő fájlt.

Az ilyen projektek kedvelt alanya a DOOM. A programozók között hagyomány lett, hogy az 1993-as lövöldözős játékot meglepő gépeken és helyeken futtatják. Ezt a változatot is az ennek szentelt Reddit-közösségben jelentették be.

## Mit jelent ez neked

A projekt bemutató jellegű, és a kép megnézésétől nem indul el a rejtett rendszer. Ehhez neked kell átnevezned és megnyitnod a fájlt.

Jól látszik viszont belőle, hogy a fájlnév és az előnézet keveset árul el a teljes tartalomról. Ne nevezz át és ne nyiss meg idegentől kapott fájlt csak azért, mert egy üzenet erre kér. Ha olyan weboldalt üzemeltetsz, amelyre képet lehet feltölteni, érdemes a képeket a szerveren újrakódolni. Ez rendszerint eltávolítja az oda nem illő adatokat.

Forrás: [Hackaday](https://hackaday.com/2026/12/26/hiding-doom-inside-a-gif-of-doom-is-pretty-dope/)
