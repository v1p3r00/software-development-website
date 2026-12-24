---
title: "Akár 27,57 millió ügyféladat szivároghatott ki a japán Sompo biztosítótól"
description: "A támadók december 4-én egy alvállalkozó kérdőíves rendszerébe jutottak be. A Sompo szerint banki és kártyaadat nem érintett, visszaélésről sem tudnak."
cover: "/images/library/lib-business-office-2/cover.webp"
coverAlt: "Irodai dolgozó az asztalánál egy csendes irodában"
coverCredit: "Fotó: Jadon Barnes xjadonx / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lone_office_worker_(Unsplash).jpg"
tags: [it-hírek, security, data-breach]
date: 2026-12-24 07:33
image: /articles/sompo-breach-27-million-records/share-hu.jpg
---

A Sompo Japan Insurance arra figyelmeztet, hogy egyik alvállalkozójának feltörésekor akár 27,57 millió rekord is illetéktelen kézbe kerülhetett. A biztosító a december 21-én közzétett második jelentésében ismertette a számot, a BleepingComputer egy nappal később írt róla.

A cég szerint a támadók nem a Sompo saját hálózatába törtek be. A Scala Communications szervereihez fértek hozzá, amely az "i-entry" nevű kérdőíves rendszert üzemelteti a biztosítónak.

## Mi történt

A jogosulatlan hozzáférés december 4-én, japán idő szerint körülbelül 3:28 és 18:11 között zajlott, írja a SmartScope technológiai oldal a Sompo jelentései alapján. A Scala ezután lezárta a támadók által használt útvonalat. A Sompo december 7-én adta ki az első közleményt.

Néhány hónapon belül ez a második eset ugyanannál az alvállalkozónál. Októberben a Scala "i-ask" nevű ügyfélszolgálati rendszerének feltörését jelentették be. A Sompo a két ügyet külön kezeli.

## Mi van a rekordokban

A Sompo csoportokra bontotta az esetleg kiszivárgott adatokat:

- legfeljebb 11,62 millió rekord névvel, elérhetőséggel, születési dátummal és kötvényszámmal
- legfeljebb 2,39 millió névvel, elérhetőséggel és kötvényszámmal
- legfeljebb 2,28 millió a biztosított személy nevével, elérhetőségével és kötvényszámával
- legfeljebb 960 ezer szabad szöveges válasz, ezek egy része egészségügyi adatot is tartalmazhat
- legfeljebb 620 ezer ismeretlen kötvényszámmal
- legfeljebb 9,7 millió olyan adat, amely a Sompo saját adatbázisa nélkül senkit sem azonosít, például egy önmagában álló kötvényszám
- legfeljebb 3 ezer egyéb kombináció

A végösszeg nem az érintett emberek száma. A SmartScope felhívja a figyelmet arra, hogy a csoportok között van átfedés, és a Sompo még egyezteti az adatokat. A cég nem közölte, hány embert érint az eset.

Bankszámlaszám, bankkártyaadat és My Number, vagyis japán személyi azonosító a Sompo szerint nincs az érintett adatok között. A vizsgálat eddig nem talált arra utaló jelet, hogy az adatokat közzétették volna, vagy visszaéltek volna velük. A BleepingComputer cikkének megjelenéséig egyetlen zsarolóvírusos csoport sem vállalta magára a támadást.

## Kiket érinthet

A rendszert többféle célra használták: szerződéskötés és kárbejelentés utáni kérdőívekhez, autóbiztosítási kampányokhoz és online szolgáltatások lemondásához. Jelenlegi és volt dolgozók, valamint ügynökségek is érintettek lehetnek, mert munkatársi felmérések is futottak rajta.

A Sompo közvetlenül értesíti az érintetteket, amint azonosította őket. A vizsgálat még tart.

## Mit jelent ez a vállalkozásodnak

A Sompo saját rendszerei kitartottak, a cégnek mégis több millió rekord lehetséges kiszivárgásáról kell számot adnia. Egy kérdőíves eszköz ártalmatlannak tűnik az ügyféladatbázis mellett, pedig ugyanazok a nevek, születési dátumok és kötvényszámok gyűlhetnek össze benne.

Ezeket bármelyik cégnél érdemes átnézni:

- Írd össze az összes külső szolgáltatást, amely ügyféladatot tárol, az űrlap-, kérdőív-, hírlevél- és foglalórendszereket is.
- Kérj kevesebb adatot. Egy elégedettségi kérdőívhez ritkán kell születési dátum.
- Töröld a régi válaszokat. Szabj határidőt, és ellenőrizd, hogy a szolgáltató tényleg törli-e őket.
- Bánj óvatosan a szabad szöveges mezőkkel. Az emberek olyasmit is beleírnak, amit nem kérdeztél, akár egészségügyi adatot is.
- Olvasd el a szerződést: mennyi időn belül kell a szolgáltatónak szólnia egy incidensről, és ki értesíti az ügyfeleket.

Ha a Sompo ügyfele vagy, fogadd gyanakvással azokat a hívásokat és e-maileket, amelyek a nevedre vagy a kötvényedre hivatkoznak. Ne nyisd meg a bennük lévő linkeket, és a biztosító hivatalos oldalán keresztül keresd az ügyfélszolgálatot.

Források: [BleepingComputer](https://www.bleepingcomputer.com/news/security/insurance-giant-sompo-warns-of-breach-exposing-276-million-records/), [SmartScope](https://smartscope.blog/en/blog/sompo-japan-i-entry-data-breach-no-bank-2026/)
