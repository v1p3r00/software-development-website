---
title: "Huawei-szabadalom: régebbi gépekkel is közelíthető lehet az 1,4 nm-es chiposztály"
description: "A 2022-es bejelentés hatszoros mintázást ír le, amely 14-18 nm-es osztásig juthat. Az még nyitott, hogy tömeggyártásban is működne-e."
cover: "/images/library/lib-hw-cpu/cover.webp"
coverAlt: "Régi processzorok gyűjteménye"
coverCredit: "Fotó: Martijn Boer / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Collection_of_historical_CPUs.jpg"
tags: [it-hírek, hardware, chips]
date: 2026-12-28 07:29
image: /articles/huawei-1-4nm-sasp-patent/share-hu.jpg
---

A Huawei egyik 2022-es szabadalmi bejelentése azt írja le, hogyan lehetne régebbi litográfiai gépekkel nagyon finom chipvezetékeket készíteni. A CN119301758A számú iratról a Wccftech írt december 27-én, és összekötötte a cég tervével, amely szerint 2031-re elérnék az 1,4 nm-es osztály sűrűségét. Az eljárás neve önillesztő hatszoros mintázás, angol rövidítéssel SASP.

Szabadalomról van szó, nem termékről. A Huawei nem jelentette be, hogy használja az eljárást, és a Wccftech is kétkedik abban, hogy gyártásban beválik.

## Miért kell kerülőút a Huaweinek

A világ legfejlettebb chipjei EUV-litográfiával készülnek, amely kevesebb lépésben rajzol nagyon finom vonalakat. Az exportkorlátozások miatt ilyen gép nem jut el Kínába. Az ottani gyártók régebbi, argon-fluorid (ArF) lézeres DUV-gépeket használnak.

Ezekből kétféle van. Az immerziós gépnél a lencse és a szilíciumszelet közötti vízréteg teszi élesebbé a képet. A száraz gép enélkül dolgozik, és kevésbé pontos. A Wccftech szerint az amerikai exportszabályok, köztük az új MATCH Act, már az immerziós gépekhez való hozzáférést is veszélyeztetik. Egy főleg száraz gépekre épülő eljárás ezért hasznos tartalék lehetne a Huaweinek.

## Hogyan működik a hatszoros mintázás

Ha a gép nem tud elég sűrű vonalakat rajzolni, a gyártók több lépésre bontják a munkát. A meglévő vonalak oldalára vékony réteget visznek fel, és azt használják sablonként az új, sűrűbb vonalakhoz. Az új vonalak a régiekhez igazodnak, innen az önillesztő név.

Az osztás két szomszédos vonal azonos pontjainak távolsága. A Wccftech ezeket a határokat adja meg:

- **Négyszeres mintázás (SAQP):** nagyjából 24 nm-es osztásig jut, ez körülbelül a 3 nm-es osztálynak felel meg.
- **Hatszoros mintázás (SASP):** 14-18 nm-ig juthat.

A Huawei módszere két szakaszból áll. Az elsőben háromszoros mintázással készülnek a páros sávok, a táp- és földvezetékekkel együtt. Ehhez elég a száraz ArF-gép. A másodikban kétszeres mintázással jönnek létre a páratlan sávok, amelyek a párosaktól eltérő magasságban futnak.

A vonalakat ezután a megfelelő helyen el kell vágni. Legalább 90 nm-es osztású vágásokhoz egy immerziós vagy két száraz levilágítás kell.

## A lépések száma a buktató

Az egyik vezetékréteg, az M1 osztása 45 nm lenne. A Wccftech Frederick Chen elemzésére hivatkozva azt írja, hogy ehhez immerziós géppel kétszeres, száraz géppel háromszoros mintázás szükséges.

Minden további lépés időbe és pénzbe kerül, és új hibát vihet a gyártásba. A lépéseket néhány nanométeres pontossággal kell egymáshoz igazítani. Egy laborban működő eljárás is adhat túl kevés jó chipet ahhoz, hogy megérje. A Wccftech szerzője azt írja, akkor hiszi el, ha látja.

## Mit mondott eddig a Huawei

A cég 2026 májusában mutatta be a LogicFolding nevű megközelítést, amellyel a legújabb gépek nélkül növelné a chipek sűrűségét. A cél az, hogy 2031-re az 1,4 nm-es osztályhoz hasonló sűrűséget érjenek el. Az 1,4 nm-hez hasonló nevek egy technológiai generációt jelölnek, a chip egyetlen valódi alkatrészének méretét sem adják meg.

A szabadalom nem bizonyítja, hogy a SASP ennek a tervnek a része. A kapcsolatot a Wccftech veti fel, nem a cég.

## Mit jelent ez a vállalkozásodnak

Ha számítógépet, telefont vagy szervert vásárolsz, a közeljövőben semmi sem változik. A céldátum öt év múlva van, és egy szabadalmi bejelentés nem árul el semmit a kihozatalról vagy az árról.

A félvezetőipar beszállítóinak azt mutatja az eset, hogyan alakítják az exportszabályok a kutatást. Ha szűkül az immerziós gépekhez való hozzáférés, a kereslet a rétegleválasztó, maró- és mérőberendezések felé tolódhat, mert a többszörös mintázás több ilyen lépést igényel. Ha ezen a területen dolgozol, kövesd, mely gépekre terjednek ki az új amerikai szabályok. A törvény jelenlegi állásáról [a chipexport-törvényről szóló cikkünkben](/hu/articles/trump-chip-bill-unsigned-taiwan/) írtunk.

Források: [Wccftech](https://wccftech.com/huawei-1-4nm-sasp-patent-dry-arf/), [Fortune](https://fortune.com/2026/05/25/huawei-touts-chip-breakthrough-to-shorten-gap-with-tsmc)
