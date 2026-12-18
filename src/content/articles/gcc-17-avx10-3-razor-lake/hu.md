---
title: "A GCC 17 támogatja az AVX10.3-at, az ACEv2-t és az Intel 2028-as Razor Lake és Coral Rapids processzorait"
description: "Késői beolvasztásokkal új x86-os MI- és vektorbővítések és a -march=razorlake kerültek a GCC 17-be, a GCC 17.1 2027 márciusa körül jöhet."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Fejlesztők laptopokon dolgoznak egy hackathonon"
coverCredit: "Fotó: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-hírek, linux, nyílt-forráskód, fordítóprogramok]
date: 2026-12-18 07:21
image: /articles/gcc-17-avx10-3-razor-lake/share-hu.jpg
---

A GNU Compiler Collection több készülő x86-os utasításkészlet-bővítés és két jövőbeli Intel processzorcsalád támogatását kapta meg. A Phoronix 2026. december 17-i beszámolója szerint a GCC 17-be bekerült az AVX10.3 kezdeti támogatása, az AI Compute Extensions második változata (ACEv2), valamint az Intel Razor Lake és Coral Rapids célplatformja. A sorozat első stabil kiadása, a GCC 17.1 2027 márciusa körül várható.

## Késve, de várhatóan

A GCC 17 fő funkciófejlesztési szakasza novemberben lezárult. Az új processzorok támogatása gyakran később is bekerülhet, mert nem érinti a meglévő célplatformokat, és segít abban, hogy a disztribúciók már az új chipekre felkészült fordítót szállítsanak. A Fedora 46 várhatóan az elsők között lesz, amely a GCC 17-et hozza.

## AVX10.3 és ACEv2

Az AVX10 az Intel egységesített vektoros utasításkészlete, amely az AVX-512 sokféle funkciójelzője helyett számozott változatokat használ. Az AVX10.3 kezdeti támogatása mellett öt új intrinsic-készlet is érkezett, köztük az AVX10_INT4_FP4 és az AVX10_CVT_BF16, továbbá a USER_DOITM. Ezeket a Phoronix nem részletezi.

Az ACEv2 az AI Compute Extensions második változata, amelyet az AMD és az Intel közösen fejlesztett az x86 Ecosystem Advisory Group keretében. Ezt a testületet a két cég az x86-os platform egységességének megőrzésére hozta létre. A Phoronix szerint az ACEv2:

- az első ACE-re épül, csökkentett pontosságú API-val,
- 4 bites formátumokat ad hozzá, és bővíti a 8 bites formátumok támogatását,
- FP16, FP32 és FP64 módokat támogat.

A 4 és 8 bites számformátumok kulcsfontosságúak az MI-modellek hatékony futtatásához, ezért építi be őket mindkét processzorgyártó az x86-ba.

## Razor Lake és Coral Rapids

A Razor Lake az Intel Nova Lake asztali és mobil processzorainak utódja, 2028-ra várható. A GCC a `-march=razorlake` kapcsolóval támogatja. A javítások szerint ugyanazokat az utasításkészlet-képességeket kínálja, mint a Nova Lake.

A Coral Rapids szerverprocesszor, amely a következő generációs Diamond Rapids Xeonokat követi, szintén 2028-ban. Kezdeti utasításkészlet-listáján AVX-512 és AMX változatok, APX_F, AVX10.1 és AVX10.2 szerepel. A lista az AVX10.2-nél véget ér, így az AVX10.3 és az ACEv2 nem része. A Phoronix szerint ezek az utód Iron Rapidsszal érkezhetnek. A Razor Lake és a Coral Rapids javításait az Intel novemberben tette közzé.

## Zen 7 még nincs

Az AMD oldalán eddig nem jelentek meg Zen 7 (`znver7`) javítások. Így a GCC 17 várhatóan nem kap külön Zen 7 célplatformot.

## Mit jelent ez a fejlesztőknek

A fordítótámogatás általában évekkel a hardver előtt érkezik. Mivel ezek a célplatformok bekerülnek a GCC 17.1-be, a 2027-ben és 2028-ban megjelenő Linux-disztribúciók már az első naptól optimalizált kódot tudnak fordítani a Razor Lake és a Coral Rapids processzorokra. Az MI-következtetéssel, matematikai könyvtárakkal és médiakóddal foglalkozó fejlesztők emulátorokban már jóval a chipek megjelenése előtt kísérletezhetnek az új intrinsicekkel.

## Mi következik

A GCC 17 most a stabilizálási szakaszba lép, a 17.1-es kiadás 2027 márciusa körül várható. Az LLVM és a Clang általában ugyanebben az időszakban kap hasonló támogatást.

Forrás: [Phoronix](https://www.phoronix.com/news/GCC-17-Adds-Razor-Lake-Coral)
