---
title: "Kihasznált nulladik napi Exchange Server-hibára adott ki enyhítést a Microsoft"
description: "A kritikus hibát Outlook Web Access-felhasználók elleni XSS-támadásokban használják."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-hírek, biztonság, sérülékenységek]
date: 2026-12-07 13:45
---

A Microsoft megerősítette, hogy támadók kihasználják a helyben telepített Exchange Server egy új, nulladik napi hibáját, és ideiglenes védelmet kapcsolt be, amíg a javításon dolgozik. A CVE-2026-145693 azonosítójú hiba az Outlook Web Access (OWA) webes levelezőfelület oldalakon átívelő szkriptelési (XSS) hibája, CVSS-pontszáma 9,3. A Microsoft december 7-én, vasárnap hozta nyilvánosságra.

## Hogyan működik a támadás

A támadó egy speciálisan összeállított e-mailt küld. Ha az áldozat megnyitja az OWA-ban, és bizonyos további feltételek teljesülnek, rosszindulatú JavaScript fut le az áldozat webes levelezési munkamenetében. A szkript a böngészőben fut, nem a szerveren, de az áldozat nevében leveleket olvashat vagy küldhet. A támadónak nem kell fiók a szerveren. A Microsoft nem közölte, a levél megnyitásán túl milyen további művelet szükséges.

A hiba az Exchange Server Subscription Edition minden frissítési szintjét érinti. Az Exchange Online nem érintett. A Microsoft közleménye csak annyit mond, hogy kihasználást észleltek. Áldozatokat vagy ágazatokat nem nevezett meg, és a támadásokat nem kötötte csoporthoz. A hibát Gregory Lesnewich, a Proofpoint munkatársa jelentette.

## A védelem, és egy csapda

Javítás még nincs, és a Microsoft nem adott meg dátumot. Addig is újra bekapcsolt egy védelmet, amelyet májusban egy korábbi OWA-s nulladik napi hibánál, a CVE-2026-42897-nél használt. A 2026. júniusi vagy újabb frissítéssel rendelkező szervereken az Exchange Emergency Mitigation (EM) szolgáltatás automatikusan alkalmazza. A szolgáltatás alapértelmezésben be van kapcsolva, és nagyjából óránként keres új védelmeket.

A csapda az, hogy a Microsoft júliusi frissítése arra kérte a rendszergazdákat, hogy távolítsák el ezt a védelmet, és leírta, hogyan akadályozzák meg a visszatérését. A letiltott védelem nem tér vissza magától, így a júliusi tanácsot követő szerverek védtelenek maradnak, amíg egy rendszergazda fel nem oldja a tiltást. A rendszergazdák a `Get-ExchangeServer | Format-List Name,MitigationsApplied,MitigationsBlocked` PowerShell-paranccsal vagy az Exchange Health Checkerrel ellenőrizhetik az állapotot. Az EM szolgáltatást használni nem tudó szervereken, például a leválasztott rendszereken, a Microsoft EOMT szkriptjével kézzel alkalmazható a védelem, a májusi CVE-számmal.

A védelemnek mellékhatásai vannak. Az OWA-ból nem lehet naptárat nyomtatni, a beágyazott képek nem mindig jelennek meg, a közzétett naptárak HTTP 500-as hibát adhatnak, és egy naptár-állapotellenőrzés hibát jelezhet. Az Internet Explorerben és az Edge IE módjában semmilyen védelmet nem ad.

## A régebbi verziók kimaradnak

Az Exchange 2016 és 2019 nem kap javítást. A fizetős kiterjesztett biztonsági programjuk októberben véget ért, és a Microsoft azt tanácsolja, hogy ezeket tartósan sebezhetőnek kell tekinteni. Az ezeket még futtató szervezeteknek érdemes megtervezniük az átállást a Subscription Editionre vagy az Exchange Online-ra.

Olvassa el a [Microsoft Exchange-csapatának bejegyzését](https://techcommunity.microsoft.com/blog/exchange/addressing-the-exchange-server-december-2026-vulnerability-cve-2026-145693/4579588). Erről írt még a [The Hacker News](https://thehackernews.com/2026/12/new-microsoft-exchange-zero-day-cve.html).

Forrás: [BleepingComputer](https://www.bleepingcomputer.com/news/security/microsoft-warns-of-exchange-server-zero-day-exploited-in-attacks/), 2026. december 7.
