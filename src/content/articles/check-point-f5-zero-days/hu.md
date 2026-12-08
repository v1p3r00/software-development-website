---
title: "Check Point felügyeleti szervereit és F5 BIG-IP APM eszközöket támadnak"
description: "A Check Point sürgősségi javítást adott ki a július 23. óta kihasznált CVE-2026-93616 hibára."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Munkaasztalok egy hackerkonferencia versenyterében"
coverCredit: "Fotó: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-hírek, biztonság, sérülékenységek]
date: 2026-09-23 13:45
---

Támadók nulladik napi sebezhetőségeket használnak ki a Check Point felügyeleti szervereiben és Spark tűzfalaiban, az F5 BIG-IP Access Policy Managerben és az Arista VeloCloud Orchestratorban. A CISA 2026. szeptember 22-én mind a négy hibát felvette a ténylegesen kihasznált sebezhetőségek listájára. A Help Net Security szeptember 23-án számolt be a támadásokról.

## Check Point felügyeleti szerverek

A CVE-2026-93616 hitelesítés előtti útvonal-bejárási hiba a Check Point felügyeleti termékeinek webszolgáltatásában. Érinti a Security Management Servert, a Multi-Domain Security Management Servert, a Log Servert, a Multi-Domain Log Servert és a SmartEventet. A támadók tetszőleges szkripteket tölthetnek fel és futtathatnak vele. A kihasználás már 2026. július 23-án elkezdődött. A Check Point szerint néhány ügyfelét érte támadás. Gyorsjavítások és kompromittálási jelek is elérhetők, és akik nem tudnak azonnal frissíteni, korlátozzák a felügyeleti szerverek elérését megbízható belső IP-címekre.

## Check Point Spark tűzfalak

A CVE-2026-85102 hitelesítés-megkerülési hiba, amely bejelentkezés nélküli távoli kódfuttatást tesz lehetővé a helyben vagy központilag kezelt Spark tűzfalakon. A javítások szeptember 9-én jelentek meg. A Check Point szerint szeptember 12-től kihasználási kísérletek hullámát látták a Spark ügyfelek ellen. A kísérletek VPN szolgáltatásokon és proxykon keresztül érkeztek. Lotem Finkelstein, a Check Point kutatási alelnöke szerint világszerte látnak kihasználási kísérleteket a Spark ügyfelek ellen. Enyhítő intézkedések csak a központilag kezelt Spark eszközökhöz vannak. A rendszergazdák keressenek szokatlan, tanúsítványalapú Mobile Access bejelentkezéseket és belső szkenneléseket.

## F5 és Arista

Az F5 BIG-IP APM CVE-2026-94127 jelű hibája hitelesítés nélküli távoli kódfuttatást enged, ha az eszköz OAuth engedélyező szerverként van beállítva. Az F5 kiadta a javítást, a watchTowr szeptember 24-én technikai elemzést tett közzé. A CVE-2026-93952 hibás bemenet-ellenőrzés az Arista VeloCloud Orchestratorban, amely a cég SD-WAN termékeinek központi kezelőfelülete. Mindkét gyártó megosztotta a kompromittálási jeleket.

## Határidők és tanácsok

Az amerikai szövetségi polgári ügynökségeknek szeptember 25-ig kellett kezelniük mind a négy hibát és ellenőrizniük rendszereiket. A magánszervezeteknek is ugyanilyen sürgősséggel érdemes eljárniuk. A hálózat szélén lévő felügyeleti és hozzáférési eszközök értékes célpontok, mert egy betörés irányítást ad a biztonsági szabályok felett és utat a belső hálózatokba. Ha a támadók már bejutottak, a frissítés önmagában nem elég, ezért fontos a naplók átnézése és a második lépcsős tevékenység felkutatása.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/09/23/check-point-f5-big-ip-apm-zero-days-targeted/), 2026. szeptember 23.
