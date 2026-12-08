---
title: "Kilencéves Linux-kernelhiba ad megbízható root-hozzáférést"
description: "A Theori által talált Copy Fail (CVE-2026-31431) a legtöbb nagy disztribúciót érinti, és nyilvános kihasználó kódja van."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Zárnyitó szerszámok készlete"
coverCredit: "Fotó: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-hírek, biztonság, linux, kernel, sérülékenységek]
date: 2026-04-30 14:45
---

A Copy Fail nevű, CVE-2026-31431 jelű Linux-kernel-sérülékenység lehetővé teszi, hogy egy jogosultságok nélküli helyi felhasználó bármely általa olvasható fájl gyorsítótárazott tartalmába írjon, a csak olvasható rendszerprogramokat is beleértve. Ezzel root jogosultság szerezhető. A hibát 2026. április 29-én az oss-security levelezőlistán hozták nyilvánosságra, a Help Net Security április 30-án számolt be róla. Nyilvános, működő koncepcióbizonyító exploit is elérhető.

## Hol van a hiba

A hiba a kernel kriptográfiai API-jában van, pontosabban az AF_ALG interfészben, amelyen keresztül a felhasználói programok socketeken át használhatják a kernel titkosítását. Az érintett kód az `algif_aead.c` és az `authencesn` AEAD-útvonal. A hibát a 4.14-es kernelbe a 72548b093ee3 commit hozta be, vagyis a nagyjából elmúlt nyolc év kernelei érintettek, ha nincsenek javítva.

## Hogyan működik

Az oss-security bejegyzés szerint a hiba írási lehetőséget ad a támadónak a page cache-be, abba a memóriába, ahol a kernel a nemrég olvasott fájlok másolatait tartja. Minden kérés 4, a támadó által választott bájtot ír felül egy választott eltolásnál abban a fájlban, amelyet a műveletbe beillesztettek. Ismételt kérésekkel több helyen is módosítható. Érvényes hitelesítési címke sem kell, mert az írás azelőtt történik, hogy a címke ellenőrzése hibával leállna.

Egy setuid program vagy más csak olvasható futtatható fájl gyorsítótárazott másolatának módosításával a támadó elérheti, hogy a rendszer magasabb jogosultsággal futtasson módosított kódot. A változás csak a memóriában él, és eltűnik, amikor a lap kikerül a gyorsítótárból, de ez elég a root jog megszerzéséhez.

## Ki találta

Az oss-security bejegyzés a Xint technikai leírására és a mögötte álló Theori biztonsági cég koncepcióbizonyító tárolójára hivatkozik.

## Javítások és enyhítés

A javítás visszavonja a helyben végzett AEAD-műveletet, és csak a kapcsolódó adatok másolását tartja meg. A 6.18.22-es, a 6.19.12-es és a 7.0-s kernelben szerepel, a felhasználóknak a disztribúciójuk kernelfrissítéseit kell telepíteniük, amint elérhetők. Aki nem tud azonnal frissíteni, letilthatja a sérülékeny modult. A javasolt megoldás az `install algif_aead /bin/false` sor hozzáadása például az `/etc/modprobe.d/disable-algif.conf` fájlhoz, majd a modul eltávolítása az `rmmod algif_aead` paranccsal.

## Miért fontos

A helyi jogosultság-emelési hibák különösen veszélyesek a megosztott rendszereken: felhős szervereken, CI-futtatókon, tárhely- és konténerplatformokon, ahol sok felhasználó vagy munkafolyamat osztozik egy kernelen. Nyilvános exploittal és egy 2017-ig visszanyúló hibával a rendszergazdáknak sürgős javításként kell kezelniük a Copy Failt.

Erről írt még: [oss-security](https://openwall.com/lists/oss-security/2026/04/29/23)

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/04/30/copyfail-linux-lpe-vulnerability-cve-2026-31431/), 2026. április 30.
