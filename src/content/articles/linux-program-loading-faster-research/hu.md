---
title: "A Mold linker szerzőjének kutatása 2,7-11-szer gyorsabbá teszi a linuxos programok betöltését"
description: "Rui Ueyama és Takahiro Shinagawa szétosztja a betöltést a linker, a loader és a kernel között. Az FFmpeg 104 helyett 20 ms alatt jut el a main függvényig."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, nyílt-forráskód, teljesítmény]
date: 2026-12-18 07:12
image: /articles/linux-program-loading-faster-research/share-hu.jpg
---

Rui Ueyama, a Mold linker vezető fejlesztője és Takahiro Shinagawa, a Tokiói Egyetem kutatója olyan kutatást tett közzé, amely szerint a linuxos programok 2,7-11-szer gyorsabban indulhatnak, ha a linkert, a dinamikus betöltőt (loader) és a kernelt is átalakítják. A „Faster Program Loading on Linux” című tanulmány 2026. december 15-én jelent meg az arXiv-on, másnap a Phoronix is beszámolt róla. Egy példa: az FFmpeg 104 helyett 20 ezredmásodperc alatt jut el a main függvényig.

## A probléma

A tanulmány összefoglalója szerint egy program betöltése Linuxon lassú, ha sok vagy nagy megosztott könyvtártól függ. Mielőtt egy program elindul, a dinamikus betöltő lépésről lépésre felépíti a teljes memóriaképét. Minden importált szimbólumot megkeres a megosztott könyvtárakban, és alkalmazza az áthelyezéseket (relocation). Nagy alkalmazásoknál ez 100 ms-ot vagy többet is igénybe vehet, mielőtt a program egyáltalán eljut a mainig, mégpedig úgy, hogy minden fájl már a lap-gyorsítótárban van.

Ueyama jó helyzetben van ahhoz, hogy ezzel foglalkozzon. A Mold előtt, amely az egyik leggyorsabb elérhető linkerként ismert, az LLVM LLD linkerén dolgozott.

## Hogyan működik az új megoldás

A szerzők nem hagyják az egész munkát az indításkor futó betöltőre, hanem három összetevő között osztják szét:

- A linker feljegyzi, melyik megosztott könyvtár definiálja az egyes importált szimbólumokat, így a betöltőnek nem kell keresnie őket.
- A linker az áthelyezéseket olyan formában tárolja, amelyet a kernel alkalmazni tud, a kernel pedig lustán, egy lap első elérésekor végzi el őket.
- A betöltő több szálon képezi le a fájlokat és oldja fel a szimbólumokat.

Két tervezési döntés fontos az elterjedéshez. Az ELF-módosítások visszafelé kompatibilisek, vagyis az új linkerrel készült programok módosítatlan Linuxon is betöltődnek, csak gyorsulás nélkül. A betöltés gyorsítására korábban használt prelinkeléssel szemben pedig a megoldás a címtér-véletlenítéssel (ASLR), ezzel a fontos biztonsági funkcióval is működik.

## Az eredmények

A prototípust tizenkét programon tesztelték, köztük az FFmpegen, a Clangen és a LibreOffice-on. Ezek 2,7-11-szer gyorsabban töltődtek be. Mivel az áthelyezések csak azokra a lapokra vonatkoznak, amelyeket a program ténylegesen használ, a main után azonnal kilépő programok 26-76 százalékkal kevesebb privát módosított (dirty) memóriával fejeződnek be.

A Phoronix további nagy alkalmazásokat is felsorol, amelyek lassan töltődnek be, és nyerhetnének a megoldással, köztük a Node.js-t, a GIMP-et, az Okulart, az Octave-ot, a Wiresharkot, az Inkscape-et, az MPV-t és a Blendert.

## Mi jön ezután

Egyelőre kutatási prototípusról van szó. A Phoronix nem írja, hogy a kód vagy a javítások nyilvánosak-e, a változtatások éles rendszerekbe kerüléséhez pedig a linkerfejlesztők, a dinamikus betöltő karbantartói és a Linux-kernel közösség együttműködése kell. A Phoronix szerzője, Michael Larabel azt írja, reméli, hogy 2027-ben a linkerek, a betöltők és a kernel is átveszik a megközelítést.

A felhasználók ezt a nagy asztali alkalmazások és fejlesztőeszközök gyorsabb indulásán éreznék, valamint a fordításigényes munkafolyamatokban, ahol a Clanghez hasonló eszközök egy build során ezerszámra indulnak el.

Forrás: [Phoronix](https://www.phoronix.com/news/Linux-Faster-Program-Loading), [arXiv](https://arxiv.org/abs/2612.23814)
