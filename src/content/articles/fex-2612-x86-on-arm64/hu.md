---
title: "Gyorsítja az x86_64 játékokat ARM64-es Linuxon a FEX 2612"
description: "A Steam Frame által is használt emulátor újabb JIT-fejlesztéseket kapott."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Fejlesztők laptopokon dolgoznak egy hackathonon"
coverCredit: "Fotó: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-hírek, linux, játékok, nyílt forráskód]
date: 2026-12-05 13:45
---

Megjelent a FEX 2612, az év utolsó kiadása abból a nyílt forráskódú emulátorból, amely x86 és x86_64 Linux-programokat futtat ARM64-es hardveren. A Phoronix 2026. december 5-én írt a kiadásról. A FEX-et széles körben használják Intel és AMD processzorokra készült windowsos és linuxos játékok ARM-es gépeken való futtatására, gyakran a Wine-nal és a Protonnal együtt.

## Új utasítások, gyorsabb kód

A kiadás több új utasításkészletet tanít meg a FEX JIT-jének, annak a résznek, amely futás közben ARM64-kódra fordítja az x86-kódot. Bekerült az AVX-IFMA, az AVX-VNNI-INT8 és az AVX-VNNI-INT16. Az AVX-IFMA csak SVE-vel, az ARM skálázható vektorbővítésével rendelkező processzorokon működik. Ezt egy új közreműködő írta, akit a GitHubon pthariensflame néven tüntetnek fel.

A kiadási jegyzet egy nagy gyorsulást nevez meg: az SHA1-hashelő kódra írt peephole-optimalizálás az adott terhelésnél közel kétszeres gyorsulást ad. Optimalizálták a PSHUFD utasítást és az SVE-osztást is. Javítottak több dekódolási hibát és egy hibát, amely miatt a verem korlátlanul nőtt.

## Jobb a 32 bites windowsos játékoknak

A munka jó része a WOW64-et célozza, azt a réteget, amely 32 bites windowsos programokat futtat 64 bites rendszeren. A FEX itt már támogatja az AVX-et, és többletterhelés nélkül kezeli a szinkron hibákat, ami a fejlesztők szerint a manipulációvédelmet használó 32 bites játékoknak segít. Egy rendszerhívás-javítás és a csak lefoglaláshoz kötött memóriakövetés eltávolítása is része a frissítésnek, ez utóbbi egyes játékokat lassított. Linuxon a FEX már nem foglal le 8 MB-ot a 32 bites vendég címtérből.

## Hardver és telepítés

A FEX 2612 a CPUID-n keresztül elérhetővé teszi az ARM64 azonosító regisztereket, javítja a processzorszámot, és támogatja a CPUID faultingot. A Qualcomm Oryon magos Snapdragon X2 Elite chipjén szoftveres tartalékmegoldást használ az RDSEED véletlenszám-utasításhoz. Javították a FEXRootFSFetcher első indításkori hibáját is, amely hiányzó gyökér-fájlrendszert jelezhetett, mert a beállítást az XDG-mappák létrejötte előtt írta ki. A Nix-felhasználók flake-et és NixOS-modult kapnak.

## Miért fontos

Az ARM-es laptopok és kézi konzolok egyre gyorsabbak, a legtöbb játék viszont még mindig x86-ra készül. A FEX-hez hasonló eszközök Linuxon hidalják át ezt a rést, ahogy a Rosetta 2 macOS-en és a Prism Windowson. A havi FEX-kiadások folyamatosan bővítik az utasítástámogatást és a sebességet, és mindegyikkel több játék lesz játszható ARM-en.

A mintegy 60 változás teljes listája a projekt [GitHub-kiadási oldalán](https://github.com/FEX-Emu/FEX/releases/tag/FEX-2612) olvasható.

Forrás: [Phoronix](https://www.phoronix.com/news/FEX-2612-Released), 2026. december 5.
