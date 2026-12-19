---
title: "A SonicWall feltételezett támadásokra figyelmeztet egy kritikus SMA 1000 hitelesítési hiba miatt"
description: "A CVE-2026-152654 (CVSS 9.8) az SMA 1000 felügyeleti REST API-jában bejelentkezés nélkül enged beállításokat olvasni és módosítani. Javítás: 12.4.3-04052."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Munkaasztalok egy hackerkonferencia versenyterében"
coverCredit: "Fotó: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-hírek, biztonság, sonicwall]
date: 2026-12-19 07:36
image: /articles/sonicwall-sma-1000-flaw/share-hu.jpg
---

A SonicWall arra figyelmezteti ügyfeleit, hogy feltételezett kihasználási kísérleteket észlelt a Secure Mobile Access (SMA) 1000 sorozatú távoli hozzáférési eszközeinek egy kritikus hitelesítésmegkerülési hibája ellen. A CVE-2026-152654 azonosítójú hiba CVSS-pontszáma 9.8, és az eszközök felügyeleti REST API-jában található. Erről a SonicWall SNWLID-2026-0024 számú biztonsági közleménye és a The Hacker News 2026. december 18-i cikke számolt be.

## A hiba

A SonicWall szerint egy távoli, hitelesítés nélküli támadó, aki eléri a felügyeleti felületet, kiolvashatja az eszköz konfigurációját, és biztonsági szempontból fontos beállításokat is módosíthat. Ha az SSH-hozzáférés is elérhető, a támadó akár az alatta futó operációs rendszer felett is átveheti az irányítást.

A cég közlése szerint tudomására jutott, hogy feltételezett kihasználási kísérletek irányulnak a sérülékenység ellen. Hozzátette, hogy ügyfélrendszereket érintő kihasználást eddig nem erősített meg. A The Hacker News szerint a hibát Vlad Stolyarov fedezte fel, akit a lap az Anthropic munkatársaként mutat be.

## Érintett és javított verziók

- Érintett: az SMA 1000 6210, 7210 és 8200v modellek 12.4.3-03670 (platform-hotfix) és korábbi firmware-rel a 12.4.x ágon
- Javítva: 12.4.3-04052 (platform-hotfix) és újabb
- Nem érintett: ugyanezek a modellek 12.5.0-03082 (platform-hotfix) vagy korábbi 12.5-ös kiadással, valamint az SMA 100 sorozat

## Ideiglenes védekezés és a behatolás jelei

Akik nem tudnak azonnal frissíteni, azoknak a SonicWall azt javasolja, hogy a felügyeleti hozzáférést korlátozzák megbízható adminisztrátori hálózatokra, az SSH-t pedig csak meghatározott adminisztrátori címekről engedjék.

A cég felsorolja azokat a jeleket is, amelyek az eszköz manipulálására utalhatnak:

- felügyeleti API-kérések adminisztrátori hálózaton kívülről, különösen ha adminisztrátori bejelentkezés nélkül sikeresek voltak
- váratlan konfigurációexportok
- az SSH-beállítások vagy az engedélyezett hosztok olyan módosításai, amelyeket egyik adminisztrátor sem végzett
- ismeretlen bejegyzések az SSH authorized_keys fájlban
- SSH-bejelentkezések ismeretlen címekről, főleg root felhasználóként
- új vagy módosított fiókok, ütemezett feladatok vagy indítószkriptek

## Háttér

Az SMA 1000 eszközök távoli hozzáférést adnak a munkatársaknak a vállalati hálózatokhoz, ezért gyakori célpontok. 2026 nehéz év volt a termékcsalád számára. Októberben a szingapúri kiberbiztonsági ügynökség egy másik kritikus SMA 1000 hibára, a 10.0-s CVSS-pontszámú CVE-2026-102255-re figyelmeztetett, és biztonsági cégek az év korábbi részében is több nulladik napi támadási hullámról számoltak be a sorozat ellen.

Az új hiba a felügyeleti felületre korlátozódik. Azokat az eszközöket, amelyek felügyeleti API-ja csak belső adminisztrátori hálózatból érhető el, sokkal nehezebb megtámadni.

## Mi várható

A SonicWall nem közölte, hány kihasználási kísérletet látott, és mikor kezdődtek ezek. Támadót sem nevezett meg. Az adminisztrátoroknak érdemes követniük az SNWLID-2026-0024 közleményt, mert a vizsgálat előrehaladtával a kihasználás státusza változhat.

## Mit jelent ez a vállalkozásodnak

- Ellenőrizd minden SMA 1000 eszköz firmware-verzióját, és a 12.4.x rendszereket frissítsd 12.4.3-04052-re vagy újabbra.
- Gondoskodj róla, hogy a felügyeleti felület és az SSH ne legyen elérhető az internetről, csak adminisztrátori hálózatokból.
- Nézd át a fenti jeleket, különösen az authorized_keys fájlt és a friss konfigurációexportokat, a frissítés után is.
- Ha behatolásra utaló nyomot találsz, induld ki abból, hogy a konfigurációt kiolvasták, és cseréld le az eszközön tárolt jelszavakat és kulcsokat.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/sonicwall-warns-of-suspected.html), [SonicWall PSIRT](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0024)
