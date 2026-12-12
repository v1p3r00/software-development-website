---
title: "Rendkívüli javítást adott ki a Microsoft egy újabb, aktívan kihasznált IIS nulladik napi hibára"
description: "Két nappal a keddi frissítések után a Microsoft soron kívül javított egy kihasznált IIS-hibát, amelyet a NemesIIS-támadások vizsgálata közben talált."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade szerverek egy rackben"
coverCredit: "Fotó: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-hírek, biztonság, microsoft, iis]
date: 2026-12-12 07:47
image: /articles/microsoft-second-iis-zero-day/share-hu.jpg
---

A Microsoft december 10-én, csütörtökön soron kívüli biztonsági frissítéseket adott ki egy új, nulladik napi sérülékenységre az Internet Information Services (IIS) webszerverében, amelyet a támadók már ki is használnak. A CVE-2026-105519 azonosítójú, 8,1-es CVSS pontszámú hiba javítása mindössze két nappal a decemberi Patch Tuesday után érkezett. Akkor a cég a NemesIIS nevű, szintén kritikus és tömegesen támadott IIS-hibát foltozta be.

A BleepingComputer szerint a Microsoft az új sérülékenységet a NemesIIS (CVE-2026-142748) vizsgálata közben fedezte fel. A cég tud az aktív kihasználásról, de nem árulta el, mikor észlelte az első támadásokat, ki áll mögöttük, és hogy a hiba nyilvánosan ismert volt-e már a javítás előtt.

## Hogyan működik a hiba

A CVE-2026-105519 az elérési utak egyenértékűségének hibás feloldásából ered. Hitelesítés nélküli támadó távolról, felhasználói közreműködés nélkül kihasználhatja egy speciálisan összeállított hálózati kéréssel. Ehhez az kell, hogy a célalkalmazás ASP.NET Forms hitelesítést és konfigurációs alapú hozzáférés-korlátozást használjon egy védett végponton.

A hatás az alkalmazástól függ. A The Hacker News szerint a támadó megkerülheti a hozzáférési korlátozásokat, érzékeny adatokhoz és védett funkciókhoz juthat, szolgáltatásmegtagadást okozhat, vagy távolról kódot futtathat. A hibát a Microsoft munkatársai, Kyle Huang és Yizhou Feng, valamint Yangzheng Li találta meg.

Az amerikai kiberbiztonsági ügynökség (CISA) felvette a hibát az aktívan kihasznált sérülékenységek katalógusába, a szövetségi polgári ügynökségeknek 2026. december 13-ig kell telepíteniük a javítást.

## Frissítések Windows 10-re, 11-re és Serverre

A Microsoft kumulatív frissítéseket adott ki a Windows és a Windows Server támogatott verzióira. A BleepingComputer listája szerint ezek között van a KB5143578 a Windows 11 26H1-hez, a KB5143579 a Windows 11 24H2, 25H2 és 26H2 verziókhoz, a KB5143580 a Windows Server 2025-höz és a KB5143584 a Windows Server 2022-höz, valamint külön hotpatch csomagok. Mivel a frissítések kumulatívak és a NemesIIS javítását is tartalmazzák, aki kihagyta a keddi frissítést, egy lépésben telepítheti mindkettőt.

## A NemesIIS elleni támadások folytatódnak

Az új nulladik napi hiba akkor jött, amikor a támadók még mindig a NemesIIS-t használják ki. Ez a 9,8-as pontszámú, kritikus ASP.NET-hiba, amelyet a Microsoft a december 8-i Patch Tuesdayn javított. A The Hacker News szerint a Huntress biztonsági cég december 10-ig 3247 érintett szervert látott, a Previdian pedig 53 ország 1037 IP-címéről 20 193 kihasználási kísérletet rögzített. A Microsoft az új hibához kiadott útmutatóban először a NemesIIS-hez kapcsolódó Defender-észleléseket sorolta fel, később ezeket egy „Exploit:Win32/IISMemLeak.BT” nevű észlelésre cserélte.

A Censys internetes keresőcég mintegy 2 millió IIS-gépet és 17,8 millió IIS-webes tulajdont számolt. Ezek közül nagyjából 72 000 gépen (valamivel kevesebb mint 4 százalék) és 520 000 webes tulajdonon látszik Forms hitelesítéses bejelentkezőoldal. A Censys hangsúlyozza, hogy ez nem a sérülékeny szerverek száma.

## Mit jelent ez a vállalkozásodnak

Ha a céged bármilyen nyilvános weboldalt, intranetet vagy üzleti alkalmazást IIS-en futtat, ezen a héten két kihasznált hiba jött egymás után. Először az internet felől elérhető IIS-szervereket és az üzletkritikus rendszereket frissítsd, és győződj meg róla, hogy az újraindítás is lefutott, mert a Microsoft szerint a védelem csak utána lép életbe.

A frissítés önmagában nem biztos, hogy elég. A Microsoft azt tanácsolja, hogy a .NET Frameworkön klasszikus ASP.NET-et futtató szervereken nézd meg, nem lopták-e el az ASP.NET gépkulcsokat. Az ellopott kulcsokkal a támadók a javítás után is bent maradhatnak, ezért a Microsoft útmutatója szerint cseréld le a kiszivárgott kulcsokat, és vizsgáld ki a gépet, mielőtt tisztának tekintenéd. Ha Azure Front Doort használsz, egyedi webalkalmazás-tűzfal szabállyal blokkolhatod a támadásokat, amíg a frissítések kimennek. Ha külső szolgáltató üzemelteti az IIS-alkalmazásaidat, kérd meg, hogy erősítse meg, mindkét decemberi javítás fent van.

Forrás: [BleepingComputer](https://www.bleepingcomputer.com/news/security/microsoft-releases-emergency-patch-for-new-iis-zero-day-exploited-in-attacks/), [The Hacker News](https://thehackernews.com/2026/12/microsoft-releases-emergency-patch-for.html), [Help Net Security](https://www.helpnetsecurity.com/2026/12/09/nemesiis-cve-2026-142748-december-2026-patch-tuesday/)
