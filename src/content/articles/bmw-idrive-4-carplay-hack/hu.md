---
title: "Ingyenes, nem hivatalos szoftver hoz vezeték nélküli CarPlayt a régebbi BMW-kbe"
description: "Az ExplorerPatcher fejlesztőjének projektje nagyjából a 2013-2016-os, iDrive 4-es autókhoz készült. Kísérleti, és végleg tönkreteheti a fedélzeti egységet."
cover: "/images/library/lib-maker-space/cover.webp"
coverAlt: "Könyvtári alkotóműhely szerszámokkal és gépekkel"
coverCredit: "Fotó: SLUB Presse2015 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Makerspace_SLUB.jpg"
tags: [it-hírek, reverse-engineering, automotive, apple]
date: 2026-12-29 07:18
image: /articles/bmw-idrive-4-carplay-hack/share-hu.jpg
---

Egyes régebbi BMW-k ingyenes szoftverrel vezeték nélküli Apple CarPlayt kaphatnak. A program 2026. december 24. óta érhető el, és az iDrive 4 rendszerrel működik, írta a Notebookcheck december 28-án. Az `nbt-aacp` nevű projekt valinettől, a windowsos ExplorerPatcher fejlesztőjétől származik. Nem a BMW vagy az Apple hivatalos terméke, és a saját leírása is súlyos károkra figyelmeztet.

## Melyik autókhoz való

A szoftver az NBT nevű egységhez készült, ez a középső kijelző mögötti számítógép. Főleg a 2013 és 2016 közötti rendszerverziókkal működik. A Notebookcheck ezeket a korlátokat sorolja fel:

- Néhány autóban gond van a zenelejátszással.
- 2012-es szoftverrel a zene egyáltalán nem megy.
- Az újabb NBT Evo egységet nem támogatja.

A saját autódat a navigáció verzióját mutató oldalon ellenőrizheted. A térkép nevében a "NEXT" szónak kell szerepelnie, az utolsó sornak pedig "NBT_" karakterekkel kell kezdődnie. Egyes autókat egy BMW-s kódolóprogrammal is elő kell készíteni.

## Mi kell hozzá

A szoftvert számítógépen kell USB-meghajtóra másolni, és az autóban onnan települ. A vezeték nélküli kapcsolathoz egy kis Wi-Fi adapter kell az autó USB-portjába. Az ajánlott típus a nagyjából 20 dolláros TP-Link Archer T3U Nano. Más, Realtek RTL8812BU chipes adapterek is működhetnek.

A projekt oldalának egy korábbi változatát tudtuk elolvasni. Az még bonyolultabb eljárást írt le, hálózati kábellel és rendszergazdai hozzáféréssel, és kábeles CarPlayt, valamint Android Autót támogatott. A leírás szerint egyetlen autón, egy BMW F30-ason próbálták ki. Az útmutató azóta változott, ezért csak a mostanira hagyatkozz.

## Mi romolhat el

A készítők kísérletinek nevezik a projektet. A Notebookcheck szerint arra figyelmeztetnek, hogy a fedélzeti egység végleg tönkremehet. Elveszhet a tolatókamera vagy a parkolási funkció is, a javítás pedig drága lehet. A gyenge akkumulátor és a megszakadt telepítés növeli a kockázatot.

Garancia nincs, és frissítést sem ígér senki. Egy szerviz vissza is utasíthatja a munkát, mert egyes részek licence nem engedi az üzleti célú felhasználást. A Notebookcheck az Edmundsra hivatkozva azt is megjegyzi, hogy az átalakítások általában csökkentik az autó beszámítási értékét.

## Más utak a CarPlayhez

Ugyanehhez a BMW-rendszerhez több cég is árul kész CarPlay-modult. Ezek drágábbak egy Wi-Fi adapternél, viszont van eladó, aki felel a termékért. A legegyszerűbb megoldás továbbra is a telefontartó és a Bluetooth-kapcsolat.

## Mit jelent ez neked

Ha minden nap szükséged van az autódra, ne kísérletezz rajta. A projekt azoknak való, akik dolgoztak már autós elektronikával, és néhány hétig kibírják működő kijelző nélkül is.

Ha mégis belevágnál, először olvasd végig a teljes leírást, és ellenőrizd az egységed verzióját. Csatlakoztass az autóhoz való akkumulátortöltőt, és előre derítsd ki, ki és mennyiért tudná megjavítani az egységet. Mindent álló autóban csinálj. Telepítés után próbáld ki a tolatókamerát és a parkolóradart, mielőtt közútra mész.

Források: [Notebookcheck](https://www.notebookcheck.net/Free-hack-gives-older-BMWs-wireless-CarPlay.1489204.0.html), [a projekt oldala a GitHubon](https://github.com/valinet/nbt-aacp)
