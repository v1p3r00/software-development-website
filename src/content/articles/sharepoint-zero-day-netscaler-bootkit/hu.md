---
title: "Kínai kötődésű hackerek két hónapig használták ki a SharePoint nulladik napi hibáját, NetScaleren bootkitet rejtettek el"
description: "A Google és a Mandiant szerint a Plume Castle csoport már a júliusi javítás előtt kihasználta a CVE-2026-56164-et, és frissítést is túlélő bootkitet telepített."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Csapatok egy capture-the-flag hackerversenyen a DEF CON-on"
coverCredit: "Fotó: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-hírek, biztonság, microsoft, kémkedés]
date: 2026-12-13 07:40
image: /articles/sharepoint-zero-day-netscaler-bootkit/share-hu.jpg
---

Egy feltehetően kínai kötődésű kémcsoport nagyjából két hónapig használta ki a Microsoft SharePoint Server egyik sebezhetőségét, mielőtt a Microsoft kijavította volna, közben pedig a Citrix NetScaler eszközein olyan bootkitet helyezett el, amely a firmware-frissítést is túléli. A megállapítások a Google Threat Intelligence Group (GTIG) és a Mandiant kutatóitól származnak, a The Hacker News csütörtökön számolt be róluk.

A Google a csoportot Plume Castle néven követi, korábban UNC6851 volt a jelölése. Tevékenysége átfed azzal a klaszterrel, amelyet a Microsoft Storm-2562 néven tart nyilván. A célpontok között észak-amerikai és európai távközlési és repülőipari cégek, valamint más szervezetek voltak.

## A SharePoint-hiba

A sebezhetőség a CVE-2026-56164 azonosítót kapta, és a Microsoft SharePoint Servert érinti. A Microsoft a 2026. júliusi Patch Tuesday keretében javította, a kutatók szerint azonban a támadók már nagyjából két hónappal korábban nulladik napi hibaként használták.

A Microsoft a hibát mindössze 5,3 pontra értékeli a CVSS-skálán. A Penligent biztonsági cég technikai elemzése szerint a NIST első értékelése 9,8 pontot adott, és a hiba a helyben telepített SharePoint Server Subscription Edition, 2019 és 2016 kiadásokat érinti. Ugyanez az elemzés azt írja, hogy az amerikai CISA 2026. július 14-én felvette a hibát az aktívan kihasznált sebezhetőségek katalógusába.

Az idővonal jól mutatja a támadók kitartását. 2026 májusában a Microsoft szigorúbb C#-típusengedélyezési listát vezetett be a SharePointban. A csoport ezután visszatért, és a CVE-2026-56164 segítségével ismét a memóriába töltötte COLDSTART nevű keretrendszerét.

## Bootkit kifejezetten NetScalerre

A kampány második része a Citrix NetScaler eszközöket vette célba. A Google nem tudta azonosítani, melyik sebezhetőségen keresztül jutottak be ezekre a támadók. Bejutás után a FLASHHILL nevű, C nyelven írt bootkitet telepítették, amely túléli a firmware-frissítést. A SMOKEHILL nevű segédeszköz, a FreeBSD tar programjának trójaival fertőzött változata, a frissítés idejére elmenti, majd visszaállítja a FLASHHILL-t. A Citrix frissítette a kompromittáltságra utaló jeleket kereső szkennerét, hogy az felismerje a FLASHHILL-t.

A kutatók további eszközöket is azonosítottak:

- WINDHILL, hátsóajtó-modul az Apache HTTP Serverhez
- PEATWIRE és FLOATWIRE, amelyek ASP.NET-kulcsokat lopnak
- PHASEWIRE, C# nyelvű webshell
- COLDSTART, .NET alapú, kilenc fő modulból és 30 bővítményből álló keretrendszer a behatolás utáni műveletekhez

Az áldozatok hálózatán belül a csoport ellopott szolgáltatásfiókokat használt, WinRM és SMB protokollon mozgott oldalirányban, az LSASS memóriájából gyűjtött hitelesítő adatokat, és az IIS naplóit szerkesztette, hogy eltüntesse a nyomait. A jelentés szerint a szokásos javítás vagy újraindítás önmagában nem távolítja el a támadót, ha az már bejutott.

Charles Carmakal, a Mandiant Consulting technológiai igazgatója a The Hacker Newsnak azt mondta, hogy a Plume Castle jelentős műveleti türelemről tett tanúbizonyságot: hetekre leállt, ha lebukástól tartott, majd visszatért. John Hultquist, a GTIG vezető elemzője közleményében így fogalmazott: „A csúcsragadozók nem tűnnek el.”

## Mit jelent ez a vállalkozásodnak

Az eset megmutatja, hogy egy közepes CVSS-pontszám nem jelent alacsony kockázatot, és hogy a hálózat szélén álló eszközök, például a NetScaler, még firmware-frissítés után is rejthetnek támadót. A kutatók ajánlásai:

- Ha még nem tetted meg, telepítsd a Microsoft 2026. júliusi SharePoint-frissítéseit.
- Kapcsold ki a névtelen hozzáférést a külső SharePoint-alkalmazásokon, és korlátozd a nem biztonságos deszerializációt.
- Nézd át az IIS és a SharePoint könyvtárait ismeretlen fájlok után kutatva, és figyeld a SharePoint végpontjait.
- Kapcsold be az IIS bővített naplózását, hogy a naplók manipulálása könnyebben kiderüljön.
- Futtasd a Citrix frissített szkennerét, és ellenőrizd, nincsenek-e jóvá nem hagyott, fejléc alapú szabályok a NetScaler konfigurációjában.

Ha a kompromittáltság jeleit találod, a javítást vagy az újraindítást ne tekintsd elégségesnek. Tervezz teljes vizsgálatot, és szükség esetén építsd újra az érintett rendszereket, a jelszavakat és kulcsokat pedig cseréld le.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/sharepoint-0-day-exploited-2-months-pre.html), [Penligent](https://www.penligent.ai/hackinglabs/cve-2026-56164/)
