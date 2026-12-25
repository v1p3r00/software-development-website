---
title: "GNU Coreutils 9.13: akár 14-szer gyorsabb karakterszámlálás és biztonsági javítások"
description: "Gyorsult a wc, a cut és a tee, nagyjából száz hibát javítottak, a gzip-archívumok pedig megszűntek. A kiadás 25 ember 450 módosítását tartalmazza."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, open-source, linux]
date: 2026-12-25 07:03
image: /articles/gnu-coreutils-9-13/share-hu.jpg
---

Új verzió jelent meg a legtöbb Linux-rendszer alapvető parancssori eszközeiből. A GNU Coreutils 9.13 december 23-án jött ki, gyorsabb szövegfeldolgozással, valamint sok hiba- és biztonsági javítással. A kiadást Pádraig Brady karbantartó jelentette be a GNU levelezőlistáján.

A Coreutils adja az olyan mindennapi parancsokat, mint a `cat`, a `cp`, a `mv` vagy a `sort`. A szkriptek, szerverek és konténerek folyamatosan ezeket hívják, így egy apró változás is rengeteg gépre jut el. Az új verzió 14 hét alatt készült, 25 ember 450 módosításából.

## Mely parancsok gyorsultak

A bejelentés szerint:

- a karaktereket számláló `wc -m` ASCII-szövegnél 14-szer, UTF-8-nál 7-szer gyorsabb
- a `cut -c` UTF-8 szövegnél 10-szer gyorsabb
- a `tee` átviteli sebessége legfeljebb 1,6-szeres
- a `basenc --base58` 20-szor gyorsabb, ha a libgmp könyvtár nélkül fordították
- a `cat` kis fájloknál már nem foglal feleslegesen sok kernelmemóriát

A gyorsulás a felsorolt kapcsolókra igaz, és főleg nagy szövegfájlok feldolgozásakor lehet érezhető.

## Biztonsági és megbízhatósági javítások

A kiadási jegyzetek nagyjából száz javítást sorolnak fel. Több közülük a biztonságot érinti:

- A `chroot --userspec` egy másik felhasználó csoportjait is hozzárendelhette, vagy már felszabadított memóriát olvashatott.
- A `sort --compress-program` az aktuális könyvtárból is elindíthatott programot, ha nem volt beállítva a PATH változó. Ez megszűnt.
- Versenyhelyzeteket javítottak többek között az `install`, az `mktemp`, a `shred` és az `ln` parancsban.

Az egyetlen fájlba csomagolt változatban megszűnt az a rés is, amelyen át egy hitelesített hívó paramétereket adhatott át a bejelentkezési shellnek. Hétköznapi hibák is eltűntek, például a `seq` végtelen ciklusai és a több bájtos karakterek téves számolása a `wc`-ben.

## Új kapcsolók, változó működés

A `timeout` csendes módot kapott, ez a `-q`. Az `env` és a `printenv` parancsnál a `--quoting-style` szabályozza, hogyan kerüljenek idézőjelbe az értékek. A `cp -i` és a `mv -i` már nem jelez hibát, ha a felhasználó nem engedi felülírni a fájlt, ami a kilépési kódot figyelő szkripteknél számíthat.

A forráskód letöltői mást is észrevesznek. A gzip formátumú archívumok megszűntek, a projekt mostantól `.tar.xz` és `.tar.zst` fájlokat ad közre.

## Mit jelent ez a vállalkozásodnak

A legtöbb cég nem kézzel telepíti a Coreutilst. Az új verzió a Linux-disztribúciókon keresztül érkezik, az időpont tőlük függ. Telepítsd a szokásos rendszerfrissítéseket, más teendőd nincs.

Ha saját konténerképeket vagy buildszkripteket tartotok karban, a frissítés előtt két dolgot ellenőrizz. A `.tar.gz` forrásarchívumot letöltő szkriptek ennél a verziónál már nem működnek. A `cp -i` vagy a `mv -i` kilépési kódjára építő szkripteket pedig teszteld újra.

Források: [Phoronix](https://www.phoronix.com/news/GNU-Coreutils-9.13), [GNU](https://lists.gnu.org/archive/html/info-gnu/2026-12/msg00009.html)
