---
title: "Hétköznapi nyelvből készít tűzfalszabályokat egy NYU-prototípus"
description: "A kutatók a beállítási hibákat csökkentenék."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-hírek, biztonság, kutatás, AI]
date: 2026-01-06 09:15
---

A New York-i Egyetem (NYU) kutatói olyan prototípust építettek, amely a hétköznapi nyelven megfogalmazott tűzfalkéréseket működő tűzfalszabályokká alakítja, a nyelvi modellt pedig rövid pórázon tartja. A Help Net Security 2026. január 6-án számolt be a tanulmányról, amely az arXiv-on 2512.10789 számon érhető el.

## A nyelvi modell csak a szándékot olvassa ki

A prototípusban egy nagy nyelvi modell egyetlen feladatot lát el: kinyeri a rendszergazda kéréséből a szándékot, például a forrásokat, célokat, protokollokat, műveleteket, zónákat és időkorlátokat. Ezt szigorú séma szerinti strukturált adatként adja vissza, nem szabad szövegként. A Help Net Security szerint a modell szerepe korlátozott és kiszámítható.

Ebből köztes reprezentáció lesz: gyártófüggetlen szabályrekord a klasszikus öt elemmel, kiegészítve iránnyal, naplózással és ütemezéssel. A rendszergazdák ezt közvetlenül el tudják olvasni és ellenőrizni.

## Determinisztikus ellenőrzések telepítés előtt

A nyelvi modell utáni lépések hagyományos, determinisztikus kódok:

1. Egy általános ellenőrző a rekord szerkezetét vizsgálja, például hiányzó mezőket, érvénytelen porttartományokat vagy ismétlődő azonosítókat.
2. Egy gyártóspecifikus ellenőrző a Palo Alto PAN-OS korlátait, a zónahasználatot és a szolgáltatásdefiníciókat nézi.
3. Egy biztonsági kapu elutasít minden olyan szabályt, amelyből hiányoznak az alapelemek, például a források, célok, zónák és protokollok.
4. Egy fordító PAN-OS parancssori konfigurációt állít elő. Más tűzfalplatformok külön háttérmodulokkal támogathatók.
5. A nyílt forráskódú Batfish eszközre épülő szimulátor egy szintetikus eszközmodellen ellenőrzi a szintaxist és az objektumhivatkozásokat.

## Eredmények és korlátok

A tesztkészleten a rendszer nagyjából 85 százalékos sikerarányt ért el. A legtöbb hiba kétértelmű megfogalmazásból vagy a platform szintaxisának szélső eseteiből adódott. A tesztek szintetikus hálózati környezetet használtak.

A kutatók több korlátot is felsorolnak. A valós kérésekből gyakran hiányoznak a zónák vagy a pontos objektumnevek, az eredmény a hálózati objektumok és szolgáltatások jól karbantartott katalógusán múlik, és a platformok eltérnek, így ami az egyik tűzfalon alkalmazásalapú szabály, az a másikon portalapú lehet. A következő lépések között szerepel több gyártó támogatása, elérhetőségi elemzés és gyakorló hálózati rendszergazdákkal végzett vizsgálat.
Erről írt még: https://arxiv.org/abs/2512.10789

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/01/06/research-natural-language-firewall-configuration/), 2026. január 6.
