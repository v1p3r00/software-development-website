---
title: "A Messenger úgy figyelmeztet a gyanús linkekre, hogy nem látja, mire kattintottál"
description: "A Meta Advanced Browsing Protection a csevegőből megnyitott káros oldalakat jelzi."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "Térfigyelő kamerák egy tető szélén"
coverCredit: "Fotó: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-hírek, biztonság, adatvédelem]
date: 2026-03-10 17:45
---

A Meta Fejlett böngészési védelmet (Advanced Browsing Protection) adott a Messengerhez. A funkció figyelmeztet a csevegésből megnyitott veszélyes linkekre úgy, hogy a Meta nem tudja meg, melyik linkre kattintott a felhasználó. A Help Net Security 2026. március 10-én számolt be róla a Meta mérnöki blogján megjelent technikai bejegyzés alapján.

## Milyen problémát old meg

A csevegésekben megosztott rosszindulatú oldalak jelszavakat lophatnak, személyes adatokat gyűjthetnek vagy kártevőt telepíthetnek. A Messenger már most is kínál Safe Browsing funkciót, amely az eszközön futó modellekkel szűri a gyanús oldalakat. A Fejlett böngészési védelem ennél tovább megy: a Meta szerint a linkeket egy folyamatosan frissített, több millió további potenciálisan rosszindulatú oldalt tartalmazó listával veti össze.

A nehézség az, hogy a Messenger csevegései végpontok között titkosítottak. A Meta nem látja az üzenetek tartalmát és a bennük lévő linkeket, így nem vizsgálhatja őket egyszerűen a szerverein. Ha minden megnyitott link a Metához kerülne ellenőrzésre, az aláásná azt a magánszférát, amelyet a titkosítás védeni hivatott.

## Hogyan működik

A Meta megoldása egy adatvédő lekérdezési rendszer, amely privát információkinyerésen alapul. Ez olyan kriptográfiai technikák családja, amelyekkel egy eszköz úgy kereshet valamit egy szerver adatbázisában, hogy nem árulja el, mit keres. A Help Net Security leírása szerint a folyamat öt lépésből áll:

1. Az alkalmazás a webcímet egy csoportazonosítóvá alakítja, rögzített szabályok szerint, amelyek sok címet egy csoportba sorolnak.
2. A link részeire vakított kriptográfiai lekérdezéseket készít, amelyek elrejtik az eredeti címet.
3. A titkosított lekérdezések a Meta szerveréhez kerülnek, amely a teljes csoportra vonatkozó titkosított adatot küld vissza.
4. Az eszköz visszafejti a választ, és helyben végzi el a végső összehasonlítást.
5. Ha a link szerepel a tiltólistán, a Messenger figyelmeztetést mutat, mielőtt az oldal megnyílna.

Mivel a szerver csak egy sok oldal által közös csoportot és vakított lekérdezéseket lát, nem tudja megállapítani, melyik konkrét linket nyitották meg. A Meta szerint a megoldás kriptográfiai és biztonságos számítási technikákat használ.

## Hogyan kapcsolható be

A beállítás a Menü, Beállítások, Adatvédelem és biztonság útvonalon érhető el. A Biztonság alatt a Biztonságos böngészés részben található a Fejlett böngészési védelem kapcsoló, amely be- és kikapcsolható. Ha a lehetőség nem jelenik meg, a Help Net Security az alkalmazás frissítését javasolja.

## Miért fontos

Az üzenetküldő alkalmazások gyakori útvonalai az adathalász és csaló linkeknek, a végpontok közötti titkosítás pedig megnehezíti a szerveroldali védelmet. A Meta megoldása megmutatja, hogyan kombinálható nagy fenyegetéslista erős adatvédelemmel. Hasonló privát lekérdezési technikákat máshol is használnak, például jelszavak kiszivárgott listákkal való összevetésére a jelszó felfedése nélkül.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/03/10/messenger-advanced-browsing-protection/), 2026. március 10.
