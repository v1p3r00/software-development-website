---
title: "Windows NT 4.0 fut egy PlayStation 2-n egy hobbiprojektnek köszönhetően"
description: "Egyedi firmware mutatja régi MIPS-es munkaállomásnak a konzolt. A DOOM és a Word is elindul rajta, a kódot a szerző szerint AI írta."
cover: "/images/library/lib-retro-computer-2/cover.webp"
coverAlt: "ZX Spectrum otthoni számítógép kiegészítőkkel"
coverCredit: "Fotó: Marcin Wichary from San Francisco, U.S.A. / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ZX_Spectrum_and_peripherals_(2190356060).jpg"
tags: [it-hírek, modding, retro]
date: 2026-12-31 07:20
image: /articles/windows-nt-playstation-2/share-hu.jpg
---

Egy programozó a Sony PlayStation 2-re telepítette a Windows NT 4.0 Workstationt, a Microsoft kilencvenes évekbeli üzleti rendszerét. Ricardo Gomes da Silva 2026. december 29-én tette közzé a projektet, a forráskódot és egy hosszú műszaki leírást. A Hackaday egy nappal később írt róla.

[A projekt szerzőjének videója: a Windows NT 4.0 telepítése PlayStation 2-re](https://www.youtube.com/watch?v=hkyXhITYosA)

A konzol eljut az asztalig, csatlakozik a hálózatra, hangot ad, és USB-s billentyűzetet meg egeret is kezel. A képernyőképeken a Microsoft Word egy régi változata látható, egy videón pedig a DOOM fut.

## Miért lehetséges ez egyáltalán

A Windows NT nem kötődött az Intel processzoraihoz. A Microsoft más chipcsaládokra, köztük a MIPS-re is kiadta. A PS2 fő processzora, az Emotion Engine szintén MIPS-alapú.

Az egyezés csak részleges. A PS2 chipjéből több olyan utasítás hiányzik, amelyre az NT számít, és a megszakításokat meg a lebegőpontos számításokat is másként kezeli. A projekt ezekre kerülőutakat használ. Az egyik egy emulátor, amely csak akkor lép közbe, ha hiányzó utasítás következik. Minden más közvetlenül a chipen fut.

A BIOS szerepét egy egyedi firmware, a ps2arc tölti be. Ez MIPS-es munkaállomásként mutatja be a konzolt a Windowsnak, így a Microsoft saját telepítője az eredeti lemezképről indulhat. A Windows kernelének egyes részeit utána a memóriában módosítja a program, ezért csak a Windows NT 4.0 Workstation egyetlen konkrét változata támogatott.

## Lassú tárhely, kevés memória

A PS2-ben 32 MB memória van. A Windows egy 512 MB-os vagy 1 GB-os virtuális lemezen ül, amely fájlként egy USB-s pendrive-on található. A csatlakozó USB 1.1-es, így a szerző olvasáskor nagyjából 860, íráskor 750 KB-ot mért másodpercenként.

Grafikus gyorsítás nincs. A kép a fő memóriában készül el, és másodpercenként 60-szor kerül át a grafikus chipre. A játékokat MIPS-re kell fordítani, a korszak szokásos PC-s programjai tehát nem indulnak el. A szerző a DOOM, a Wolfenstein 3D, a Duke Nukem 3D és a Quake megfelelő változatát közzétette.

## AI írta, egyetlen konzolon tesztelték

A szerző nyíltan leírja, hogy a firmware-t és a szoftvert AI írta, a hibakeresés pedig a Claude segítségével zajlott. Az ötlet és a blogbejegyzés embertől származik.

A projektet sem a Microsoft, sem a Sony nem támogatja. Csak a szerző saját konzolján, egy vékonyított, SCPH-90006-os modellen próbálták ki. A bejegyzés „elég jónak” nevezi az eredményt, további fejlesztést nem ígér, és azt tanácsolja, hogy a rendszert senki se kösse az internetre. Arra, hogy mi értelme van az egésznek, a szerző azt írja: semmi.

Nem ez az első asztali rendszer a PS2-n. A Hackaday megjegyzi, hogy a Linux megelőzte. A szerző 2025-ben a Go programozási nyelvet is átvitte a konzolra.

## Mit jelent ez neked

Ez a projekt a régi hardverek kedvelőinek szól. Kell hozzá egy olyan PS2, amelyen már futnak házilag készített programok, egy pendrive és a megfelelő NT-verzió érvényes példánya. Ha csak viszontlátnád a Windows NT-t, egy virtuális gép a PC-den sokkal egyszerűbb. Fejlesztőként a blogbejegyzésből tanulhatsz a legtöbbet, mert lépésről lépésre megmutatja, mennyire függ egy operációs rendszer a processzor apró részleteitől.

Forrás: [Ricardo Gomes da Silva](https://rgsilva.com/blog/ps2-nt/), [Hackaday](https://hackaday.com/2026/12/30/can-you-imagine-a-more-exciting-ps2-game-than-windows-nt/)
