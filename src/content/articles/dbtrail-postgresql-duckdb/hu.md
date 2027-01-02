---
title: "Parquet-másolattal gyorsítja a nehéz PostgreSQL-riportokat a DBTrail"
description: "A nyílt forráskódú eszköz pár másodperces késéssel másolja az éles adatokat, és DuckDB-vel kérdezi le őket. Saját tesztjében tízszeres gyorsulást mért."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Kábelek egy szerver hátoldalán"
coverCredit: "Fotó: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-hírek, programming, open-source]
date: 2027-01-02 07:08
image: /articles/dbtrail-postgresql-duckdb/share-hu.jpg
---

A DBTrail nevű nyílt forráskódú adatbázis-riportoló már a PostgreSQL-t is támogatja. Az éles adatokról szinte élő másolatot tart Parquet fájlokban, és a nehéz riportokat ezen futtatja a DuckDB motorral. Az InfoQ 2026. december 31-én mutatta be a fejlesztést, a projekt a saját mérését december 1-jén tette közzé.

A cél az, hogy a nagy riportok ne lassítsák le az ügyfelek által használt alkalmazást.

## Milyen gondot old meg

A PostgreSQL soronként tárolja az adatokat. Ez jó egy webshopnak, amely egyszerre egy rendelést olvas vagy módosít. Egy egész évet összesítő riportnak viszont rengeteg soron kell végigmennie, és közben a vásárlásokkal verseng a processzorért és a lemezért.

Gyakori megoldás az olvasási replika, vagyis egy második szerver ugyanazokkal az adatokkal. Ez leveszi a terhet a fő szerverről, de maga a riport lassú marad, mert az adatok tárolása ugyanolyan.

A Parquet oszloponként tárol. Ha egy riportnak csak a dátum és az összeg kell, csak ezt a két oszlopot olvassa be. A DuckDB elemző adatbázismotor, pont ilyen munkára készült.

## Hogyan működik a DBTrail

Az eszköz a PostgreSQL logikai replikációján keresztül kapja meg a változásokat, és beírja őket a másolatba. A riportoló programok egy külön címre csatlakoznak, amely PostgreSQL-ként viselkedik, így sok esetben elég lehet a kapcsolat átállítása.

Megadhatod, milyen régi lehet az adat. Ha a másolat ennél jobban lemarad, a riport a fő adatbázison fut le. Oda kerülnek azok az utasítások is, amelyeket a másolat nem tud kezelni.

A DBTrail a sorok korábbi változatait is megőrzi. Ez akkor segít, ha valaki rossz adatokon futtat `UPDATE` vagy `DELETE` parancsot, mert az eszköz elő tudja állítani a visszaállító SQL-t.

## Mit mutatott a teszt

A projekt egy ugyanakkora AWS-szerveren futó PostgreSQL 18 replikával hasonlította össze a DBTrailt. A teszt hat órán át tartott 22 elemző lekérdezéssel, miközben a fő adatbázisba folyamatosan érkeztek a rendelések.

- A riportok átlagosan 10,5-szer gyorsabban futottak (mértani átlag).
- Egy teljes sorozat a DBTrailen körülbelül 1, a replikán körülbelül 18 percig tartott.
- A másolat általában 5, legfeljebb 10 másodperccel maradt le.
- A DBTrailen átküldött rövid olvasások lassabbak voltak: a medián 3 ezredmásodperc, közvetlenül küldve 0,8.

Ezek a készítő saját számai, egyféle terhelés mellett. A forrásadatbázisban másodpercenként nagyjából 260 sor változott, egy forgalmasabb rendszer másképp viselkedhet. A bejegyzés szerzője, Daniel Guzman-Burgos is azt írja, hogy nálad más eredmény jön ki. A mérés ismert TPC-tesztekre épül, de nem hivatalos TPC-eredmény.

## Mire figyelj telepítés előtt

A DBTrail a PostgreSQL 15-18 változatát támogatja saját szerveren, Amazon RDS-en és Aurorán. Bővítmény és a táblák módosítása nem kell, de vannak feltételek:

- A `wal_level` értéke `logical` legyen. Ha át kell állítanod, újra kell indítani a PostgreSQL-t.
- A szerveren kell egy publikáció és egy replikációs slot.
- Ha a DBTrail leáll, a slot megőrzi a régi naplófájlokat a fő szerveren, és ezek megtölthetik a lemezt.

Kezdés előtt állíts be riasztást a replikációs slot méretére. A szerver csak Linuxon fut, a RHEL 8 és a rá épülő rendszerek nem támogatottak. A licenc Apache 2.0.

## Mit jelent ez a vállalkozásodnak

Ha a webshopod vagy a belső rendszered minden havi könyvelési riportnál belassul, először keresd meg az okot. Lehet, hogy elég egy index, egy jobb lekérdezés vagy egy előre kiszámolt összesítő tábla, és ezt fenntartani is olcsóbb.

Külön elemző másolat akkor éri meg, ha sok a riport, nagy az adat, és pár másodperc késés nem számít. Másik lehetőség a ClickHouse vagy a rendszeres export DuckDB-hez. Ne használd a másolatot ott, ahol a legfrissebb érték kell, például a készlet ellenőrzésekor a vásárlás pillanatában.

Kezdd az adatbázisod tesztmásolatával és a három leglassabb riportoddal. Az időn kívül az eredményeket is vesd össze az eredetivel.

Forrás: [InfoQ](https://www.infoq.com/news/2026/12/dbtrail-postgresql-analytics/), [DBTrail](https://blog.dbtrail.com/postgresql-heavy-reports-in-seconds/), [GitHub](https://github.com/dbtrail/dbtrail)
