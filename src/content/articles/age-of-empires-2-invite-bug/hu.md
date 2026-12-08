---
title: "Játékmeghívón át gépátvételt lehetővé tevő hibát javított az Age of Empires II-ben a Microsoft"
description: "Egy rosszindulatú meghívóval a támadó átvehette volna az áldozat gépét."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Munkaasztalok egy hackerkonferencia versenyterében"
coverCredit: "Fotó: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-hírek, biztonság, sérülékenységek, játékok]
date: 2026-07-15 22:15
---

A Microsoft kijavított egy súlyos biztonsági hibát az Age of Empires II: Definitive Editionben, az 1999-es stratégiai játék felújított változatában. A CVE-2026-50663 azonosítójú hibán keresztül egy támadó átvehette az irányítást a játékos számítógépe felett egy rosszindulatú többjátékos váróteremmel, írta 2026. július 15-én a TechCrunch. A javítás a Microsoft júliusi Patch Tuesday frissítéseivel érkezett.

## Hogyan működött a támadás

A Microsoft távoli kódfuttatást lehetővé tevő sebezhetőségként sorolja be a hibát, 10-ből 8,8-as CVSS pontszámmal. Rick de Jager biztonsági kutató egy X-en közzétett videóban mutatta be, és egy mondatban foglalta össze: elég belépni a támadó játékszobájába, elfogadni (akár automatikusan) az egyedi tartalmat, és máris távoli kódfuttatás történik.

https://x.com/rdjgr/status/2077331427549421918

A gyakorlatban az áldozatnak csak csatlakoznia kellett egy támadó által létrehozott szobához, és elfogadnia a játék által felkínált egyedi tartalom letöltését, ami automatikusan is megtörténhet. A Rapid7 biztonsági cég szerint a sikeres kihasználás lehetővé teszi, hogy a támadó váratlan helyekre helyezzen el rosszindulatú fájlokat a célgépen. A rossz helyre került fájlokkal aztán a támadó kódja futtatható, ami gyakorlatilag átadja a számítógép irányítását.

## Támadtak-e vele

A TechCrunch szerint nincs jele annak, hogy a hibát éles támadásokban kihasználták volna. A Microsoft a kihasználást kevésbé valószínűnek ítélte, és a hiba a javítás előtt nem vált nyilvánossá. Akik a Steamen vagy az Xbox alkalmazáson keresztül frissen tartják a játékot, automatikusan megkapják a javítást.

## Rekordméretű Patch Tuesday

Az Age of Empires javítása csak egy volt a sok közül. A Rapid7 szerint a Microsoft július 14-én kiadott frissítései 622 sebezhetőséget javítottak, köztük rekordnak számító 416-ot csak a Windowsban. A TechCrunch a növekvő számokat részben azzal hozta összefüggésbe, hogy a biztonsági kutatók MI-eszközökkel gyorsabban találnak hibákat.

## Miért célpont a játék

A többjátékos játékok gyakran töltenek le pályákat, modokat és forgatókönyveket más játékosoktól, ezért rosszindulatú fájlok útjává válhatnak. Ugyanez a minta más játékoknál is felbukkant, ahol egyedi tartalmat vagy meghívókat használtak kód bejuttatására. Egy 1999-ben megjelent játék esete arra emlékeztet, hogy a régi kódrészek évekig sebezhetők maradhatnak, ha egy címet felújítanak és új játékosokkal ismét online elérhetővé tesznek.

## Mit tegyenek a játékosok

Frissítsék a játékot, és amíg a javítás nincs telepítve, legyenek óvatosak az idegenek játékszobáival és az egyedi tartalmak automatikus elfogadásával.

Erről írt még a [Rapid7](https://www.rapid7.com/blog/post/em-patch-tuesday-july-2026/).

Forrás: [TechCrunch](https://techcrunch.com/2026/07/15/microsoft-patches-bug-in-video-game-age-of-empires-ii/), 2026. július 15.
