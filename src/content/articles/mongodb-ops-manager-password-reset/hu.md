---
title: "Kritikus MongoDB Ops Manager hiba: bárki új admin jelszót állíthat be"
description: "A CVE-2026-155101 hibával belépés nélkül is átvehető a legfőbb Ops Manager fiók. A 8.0.29 és a 9.0.3 javítja, a támadókód viszont már nyilvános."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade szerverek egy rackben"
coverCredit: "Fotó: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-hírek, security, databases]
date: 2026-12-25 07:33
image: /articles/mongodb-ops-manager-password-reset/share-hu.jpg
---

Kritikus hibát hozott nyilvánosságra a MongoDB az Ops Managerben, a MongoDB-adatbázisok helyi üzemeltetésére, felügyeletére és mentésére szolgáló eszközében. Egy támadó bejelentkezés nélkül is új jelszót adhat egy másik fióknak, akár a legmagasabb jogú Global Ownernek is. A 2026. december 22-én bejelentett sebezhetőség azonosítója CVE-2026-155101, a javítást a 8.0.29-es és a 9.0.3-as verzió tartalmazza.

## Mennyire súlyos

A hiba a CVSS 4.0 skálán 9,3, a CVSS 3.1 skálán 9,8 pontot kapott. Hálózaton keresztül kihasználható, és a jogos felhasználónak semmit sem kell tennie hozzá.

Azokat a telepítéseket érinti, ahol a felhasználók maguk is regisztrálhatnak, és ez az alapbeállítás. A gond forrása, hogy a jelszó-visszaállítás következetlenül kezeli a Unicode kis- és nagybetűket. A támadó regisztrálhat egy meglévő névhez megtévesztésig hasonló felhasználónevet, majd annak a visszaállítási folyamatával felülírhatja az eredeti fiók jelszavát.

A MongoDB szerint ez teljes rendszergazdai hozzáférést adhat az Ops Manager telepítéséhez. A támadó az összes ott kezelt szervezet és projekt adatait olvashatja és módosíthatja, a valódi rendszergazdákat pedig kizárhatja. Az érintett fiókok az Ops Manager konzoljához tartoznak, az adatbázisok saját felhasználói ettől különállnak.

## Verziók

- Érintett: 8.0.0 és 8.0.28 között, valamint 9.0.0 és 9.0.2 között
- Javított: 8.0.29 és 9.0.3, mindkettő december 3-án jelent meg

A CVE-bejegyzés első változatából nem derült ki egyértelműen, melyik kiadás tartalmazza a javítást. Ezt később pontosították, és a MongoDB a kiadási jegyzeteket is kiegészítette. A cég a The Hacker Newsnak azt mondta, hogy a hibát a saját belső biztonsági programja találta meg.

## Kihasználják-e

Támadásról egyelőre nincs hír, és az amerikai kiberbiztonsági ügynökség, a CISA kihasznált sebezhetőségeket gyűjtő listáján sem szerepelt a legutóbbi ellenőrzéskor. A CISA szerint ugyanakkor a támadás automatizálható. A The Hacker News december 24-én azzal egészítette ki a cikkét, hogy már nyilvános egy támadókód, bár a működését a lap nem ellenőrizte.

Nehéz megmondani, hány rendszer van veszélyben. A BleepingComputer a Shodan adataira hivatkozva azt írja, hogy több mint 157 ezer MongoDB-szerver látszik az interneten, de nem tudni, közülük hánynál érhető el az Ops Manager konzolja. A 8.0.29-es verziót mindössze 255 példányon látták.

## Mit tegyél

1. Frissítsd az Ops Managert a 8.0.29-es vagy a 9.0.3-as verzióra.
2. Ha ez azonnal nem megy, állítsd be a konfigurációs fájlban a `mms.user.invitationOnly=true` értéket. Ezután új felhasználó csak meghívóval léphet be. A The Hacker News kiemeli, hogy ez csökkenti a kitettséget, de nem pótolja a frissítést.
3. A konzolt csak VPN-ről vagy a belső hálózatról engedd elérni.
4. Nézd át a naplót váratlan jelszó-visszaállítások és a meglévő adminokéra hasonlító új fiókok után kutatva.

## Mit jelent ez a vállalkozásodnak

Az Ops Manager központi pont, aki megszerzi, az minden általa kezelt adatbázist és mentést elér. Ha külső szolgáltató üzemelteti az adatbázisaidat, kérdezd meg, használ-e Ops Managert, és melyik verziót. Az ilyen felügyeleti konzoloknak akkor sem szabad nyíltan elérhetőnek lenniük az internetről, ha minden frissítés fent van rajtuk.

Források: [The Hacker News](https://thehackernews.com/2026/12/critical-mongodb-ops-manager-flaw-lets.html), [BleepingComputer](https://www.bleepingcomputer.com/news/security/critical-mongodb-ops-manager-flaw-lets-hackers-reset-admin-passwords/)
