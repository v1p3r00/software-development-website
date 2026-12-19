---
title: "Nintendo-szabadalom ír le MI-alapú veszteségmentes tömörítést, amellyel több férhetne a Switch 2 kártyáira"
description: "A december 17-én közzétett US 2026/0406103 A1 számú bejelentés kis neurális hálókkal jósolja meg bájtról bájtra a játékadatokat. A szabadalom nem jelent kész terméket."
cover: "/images/library/lib-gaming-handheld/cover.webp"
coverAlt: "Nagy kijelzős kézi játékkonzol"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:PlayStation-Vita-1101-FL.jpg"
tags: [it-hírek, gaming, nintendo]
date: 2026-12-19 07:10
image: /articles/switch-2-patent-ai-compression/share-hu.jpg
---

A Nintendo egyik, 2026. december 17-én az Egyesült Államokban közzétett szabadalmi bejelentése kis neurális hálózatokra épülő, veszteségmentes tömörítési eljárást ír le. A Wccftech, amely a Patentlyze szabadalomfigyelő szolgáltatás jelzése nyomán december 18-án írt a bejelentésről, úgy véli, a technika révén több játék férhetne el a Switch 2 64 GB-os játékkártyáin és 256 GB-os belső tárolóján. Mint minden szabadalom, ez is kutatási irányt mutat, nem megerősített funkciót.

## Hogyan működik az eljárás

A US 2026/0406103 A1 számú bejelentés minden fájlt egyszerű bájtfolyamként kezel. A Wccftech értelmezése szerint a folyamat több lépésből áll:

- A játékfájlokat ott vágják szakaszokra, ahol a bájtminta megváltozik, a kis fájlokat pedig csoportosítják.
- Minden szakaszhoz egy kis neurális hálót tanítanak, amely a következő bájtot jósolja meg. A tanítás méretbüntetést is tartalmaz, így a háló egyensúlyt tart a saját mérete és a jóslás pontossága között.
- A háló súlyait kettő hatványaira kerekítik, majd egy második kódolóval újra tömörítik. A tárolt modell végül nagyjából 1-40 kilobájtos.
- Kitömörítéskor a rendszer ugyanazt a hálót futtatja le, alkalmazza a tárolt javításokat ott, ahol a jóslás hibás volt, és pontosan visszaállítja az eredeti bájtokat.

Mivel az eljárás nyers bájtokon dolgozik, nem kötődik adott adattípushoz. Elvben játékkódra, hangra, textúrákra és más képekre is alkalmazható. A Wccftech szerint a kitűzött cél "to reduce file size without impacting a system's performance", vagyis a fájlméret csökkentése a rendszer teljesítményének rontása nélkül.

## Az ár

A hálók tanítása lassú, a Wccftech szerint órákig vagy akár hetekig tarthat. A szabadalom ezt a munkát a fejlesztői oldalra helyezi: a Nintendo vagy a játékstúdió a saját rendszerein futtatná a tanítást a játék összeállításakor. A játékos konzolja csak a dekódert futtatná, ez a folyamat gyors része.

Az ilyen prediktív tömörítés bevett ötlet az informatikában, és a játékokon kívül már léteznek neurális hálókkal adatot modellező tömörítők. A bejelentés újdonsága az, hogy játékterjesztésre teszi gyakorlatiassá a megközelítést, apró, szakaszonkénti modellekkel és a drága kódolás, illetve az olcsó dekódolás szétválasztásával.

## Miért számít a tárhely a Switch 2-n

A tárhely visszatérő téma a Switch 2 körül. A konzol 256 GB belső tárolóval érkezik, játékkártyái pedig a Wccftech által említett kiépítésben legfeljebb 64 GB-osak. A nagy, külső kiadós játékok nem mindig férnek el, és egyes kiadók olyan dobozos változatot adtak ki, amely csak a letöltéshez szükséges kulcsot tartalmazza. Jobb tömörítéssel elméletben több teljes játék kerülhetne a kártyára, és több cím férne el a belső tárolón.

A Wccftech óvatosan kezeli saját elemzésének korlátait. A lap szerint a szabadalom összefoglalója nehezen követhető, a magyarázat pedig a saját értelmezése. Azt is megjegyzi, hogy a Nintendo egyszerűen nagyobb kártyákat is gyárthatna, így a 64 GB nem rögzített felső határ.

## Amit nem tudunk

A Nintendóhoz hasonló cégek sok olyan ötletre is szabadalmat jelentenek be, amelyből soha nem lesz termék. A bejelentés a beszámoló alapján nem mondja meg, mikor és egyáltalán használják-e az eljárást, és a Wccftech nem közöl tömörítési arányokat valódi játékadatokra. A Nintendo nem jelentett be új tömörítési technológiát a konzolhoz.

A cikk egyetlen lap értelmezésén alapul, független elemzés az írás idején nem volt elérhető.

## Mit jelent ez neked

A Switch 2 tulajdonosai számára ma semmi sem változik. Ha a Nintendo bevezetne egy ilyen eljárást, a haszon észrevétlenül érkezne: kisebb letöltések, több játék kártyánként és több hely a belső tárolón, a betöltési sebesség romlása nélkül, ha a dekóder valóban olyan gyors, mint ahogy a szabadalom állítja. Amíg a Nintendo vagy a fejlesztők meg nem erősítik, kezeld ezt az egyik lehetséges iránynak, ne érkező funkciónak, és ha bővül a játékgyűjteményed, továbbra is számolj egy microSD Express kártyával.

Forrás: [Wccftech](https://wccftech.com/nintendo-switch-2-patent-fit-more-games-on-64-gb-cartridges-256-gb-storage/)
