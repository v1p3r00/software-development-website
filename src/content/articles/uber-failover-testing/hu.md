---
title: "Az Uber havonta 2000-szer teszteli éles forgalommal, kibírnák-e a szolgáltatásai egy régió kiesését"
description: "A Muttloader valódi kéréseken állítja elő egy regionális átállás terhelését. 2025 végén 39 kritikus szolgáltatásnál talált kevés kapacitást."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Folyosó szerverszekrények között egy adatközpontban"
coverCredit: "Fotó: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-hírek, cloud, devops]
date: 2026-12-30 07:32
image: /articles/uber-failover-testing/share-hu.jpg
---

Az Uber bemutatta, hogyan ellenőrzi folyamatosan, hogy a szolgáltatásai túlélnék-e egy teljes adatközponti régió kiesését. A tesztek valódi ügyfélforgalommal, állandó emberi felügyelet nélkül futnak. A cég mérnöki bejegyzését az InfoQ foglalta össze 2026. december 28-án.

Failovernek, vagyis átállásnak hívják, amikor egy régió hibája esetén a forgalmat egy másikba irányítják. Ez csak akkor működik, ha a megmaradt régió elbírja a többletterhelést.

## A leállás, amelyből a projekt született

2020 októberében az egyik régióban meghibásodott az Uber Eats kiszállításait követő adatbázisfürt. A mérnökök átirányították a forgalmat egy másik régióba, de az ottani infrastruktúra nem bírta a terhelést. A mentés második leállást okozott, és a rendelések nagyjából felére órákig nem jutott futár.

Az Uber már akkor is tartott az egész cégre kiterjedő vészhelyzeti gyakorlatokat. Ezeket drága volt megszervezni, kockázattal jártak, csúcsidőben nem mindig lehetett megtartani őket, és egyetlen alulméretezett szolgáltatás is megakaszthatta az egészet. A tesztkörnyezet sem segített eleget, mert nem tudta utánozni több ezer változó szolgáltatás valódi forgalmát.

## Így működik a Muttloader

A belső platform neve Muttloader. Nem kapcsol le egy egész régiót. Egy-egy szolgáltatás élő kéréseit kevesebb egészséges példányra küldi, így minden példány akkora terhelést kap, amekkorát valódi átálláskor kapna.

- **Ellenőrzés indulás előtt.** A rendszer megnézi a kapacitást, a forgalom egyenletességét és azt, hogy a szolgáltatás kiszámíthatóan skálázódik-e.
- **Fokozatos emelés.** Egy szabályozó a célértékig növeli a terhelést, ami általában egy adott processzorkihasználtság, majd a beállított ideig ott tartja.
- **Folyamatos figyelés.** Több száz jelzést követ, köztük a memóriahasználatot, a válaszidőt és a várakozó kéréseket.
- **Automatikus leállítás.** Ha a szolgáltatás váratlanul romlani kezd, a teszt véget ér.

A Muttloadert is védik a saját hibáitól. Az új verziókat szakaszosan vezetik be, és a rendszer észreveszi azt a forgalomátirányítást, amely nem járt le időben.

## Eredmények az Uber szerint

A cég öt év alatt több tízezer tesztet futtatott. Jelenleg havonta körülbelül 2000-nél tart, közel 500 szolgáltatáson.

2025 végén a tesztek 39 kritikus szolgáltatást találtak, amely nem bírta volna el az ünnepi csúcsidőszakban várható átállási terhelést. A csapatok ezeket még időben kijavították. Az Uber szerint egy 2026-os nagyobb leállásnál a Muttloaderrel tesztelt szolgáltatások egyikénél sem volt kapacitáshiány.

A mérésekből az is látszik, hol túl nagy a tartalék. A cég közlése szerint 2025 óta több mint 125 000 processzormagot szabadítottak fel, és több tízmillió dolláros megtakarítást tulajdonítanak ennek és a kapcsolódó optimalizálásoknak.

## Korlátok

A módszer az állapotmentes szolgáltatásokhoz illik, ahol bármelyik példány bármelyik kérésre tud válaszolni. Az adatot tároló rendszereknél nem mindig lehet így átrendezni a forgalmat. A téves riasztások, az eltérő hardverek és a szolgáltatások közötti függőségek is nehezítik a tesztelést.

## Mit jelent ez a vállalkozásodnak

A tanulság kisebb cégnél is használható. Az a tartalék, amely még soha nem kapott valódi terhelést, csak feltételezés.

- Írd össze, minek kell működnie akkor is, ha kiesik a fő szervered vagy a felhőrégiód.
- Próbáld ki az átállást egy csendes, előre bejelentett időpontban, és rögzítsd, mikor kell leállítani a tesztet.
- Nézd meg, hogy a tartalék a csúcsterhelést is elbírja-e, ne csak az átlagosat.
- Nagyobb változtatások után és a legforgalmasabb szezonod előtt ismételd meg a tesztet.

Forrás: [InfoQ](https://www.infoq.com/news/2026/12/uber-failover-testing/)
