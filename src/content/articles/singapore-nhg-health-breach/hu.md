---
title: "1,1 millió ember adataihoz fértek hozzá egy szingapúri egészségügyi csoportnál, egy felmérő app volt a kapu"
description: "A behatolók augusztusban és szeptemberben háromszor jutottak be az NHG Health ügyfélrendszerébe. Krónikus betegségek kódjait is láthatták."
cover: "/images/library/lib-health-pills/cover.webp"
coverAlt: "Fehér tabletták egy asztalon"
coverCredit: "Fotó: Mx. Granger / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Iodine_pills.jpg"
tags: [it-hírek, security, healthcare, data-breach]
date: 2026-12-27 07:36
image: /articles/singapore-nhg-health-breach/share-hu.jpg
---

Behatolók jutottak be a szingapúri NHG Health állami egészségügyi csoport ügyféladatbázisába, és nagyjából 1,1 millió ember személyes adataihoz fértek hozzá. A csoport 2026. december 22-én, egy kiberbiztonsági ellenőrzés során fedezte fel az esetet. A BleepingComputer december 24-én írt róla.

Az NHG Health Szingapúr középső és északi részét látja el. A naplók szerint a behatolók augusztusban és szeptemberben összesen háromszor léptek be, vagyis az eset körülbelül három hónapig rejtve maradt.

## Egy felmérés volt a bejárat

A támadók egy betegvisszajelzéseket gyűjtő alkalmazáson át jutottak be. A vizsgálat szerint az alkalmazás egyik gyengeségét használták ki, és visszaéltek egy munkamenetkulccsal. Ez az a digitális belépő, amely bejelentkezve tart egy felhasználót vagy programot.

Innen érték el az ügyfélkapcsolati rendszert, ahol a csoport az elérhetőségeket tárolja. Az alkalmazáshoz az NTT, az Avanade, a Microsoft, a Sitecore és a Vercel is kapcsolódik. A cikk nem írja, melyikük szoftverében volt a feltételezett hiba.

Októberben telepítettek egy biztonsági frissítést, azóta nem észleltek újabb behatolást.

## Mihez fértek hozzá

- nevek, elérhetőségek és életkorok
- NRIC-számok, vagyis a szingapúri személyazonosító számok
- krónikus betegségek adminisztratív kódjai

Az utolsó a legérzékenyebb. Egy kód nem teljes kórlap, de utalhat arra, milyen betegséggel él valaki.

A betegek orvosi dokumentációját és pénzügyi adatait külön tárolják, ezek nem kerültek veszélybe. A vizsgálat nem talált bizonyítékot arra, hogy az adatokat módosították vagy kimásolták volna, és váltságdíjat sem kért senki. A bizonyíték hiánya viszont nem jelent biztonságot, ezért az érintetteknek érdemes óvatosnak maradniuk.

## Az AI szerepe

Ong Ye Kung egészségügyi miniszter olyan alkalmi támadásnak nevezte az esetet, amely AI-eszközökkel használ ki sebezhetőségeket. A hatóságok nem közölték, milyen eszközökről lehet szó, és a használatukat sem erősítették meg.

A minisztérium gyakoribb biztonsági frissítéseket tervez. Maga is bevetne mesterséges intelligenciát behatolási tesztekhez, vagyis saját rendszerei feltörésével keresné meg előre a gyenge pontokat.

Az NHG Health letiltotta az érintett fiókot, és lekapcsolta az ügyfélfelméréseket. Az esetet jelentette a kiberbiztonsági ügynökségnek, az adatvédelmi hatóságnak és a rendőrségnek.

## Mit jelent ez a vállalkozásodnak

Az orvosi rendszerek kitartottak. A gondot egy mellékes eszköz okozta, amely egy nagy adatbázishoz kapcsolódott. Sok cégnél van hasonló: kérdőív, foglalási űrlap vagy hírlevélküldő, amely látja az ügyféllistát.

- Írd össze, milyen külső eszközök olvashatják az ügyféladataidat, és vedd el a felesleges hozzáférést.
- Egy kérdőív csak azokat a mezőket kapja meg, amelyeket használ. Személyi azonosító vagy egészségügyi kód ritkán való oda.
- A hozzáférési kulcsok járjanak le, és rendszeresen cseréld őket.
- Nézd át rendszeresen a belépési naplókat. Itt három nyár végi belépés csak decemberben derült ki.

Ha a te adataid is az NHG rendszerében lehetnek, gyanakodj minden olyan üzenetre, amely az egészségedre vagy az azonosító számodra hivatkozik. A hivatalos tanács is az, hogy figyelj az adathalászatra és a személyazonossággal való visszaélésre.

Forrás: [BleepingComputer](https://www.bleepingcomputer.com/news/security/singapore-healthcare-data-breach-impacts-11-million-people/)
