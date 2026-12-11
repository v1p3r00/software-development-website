---
title: "Az FBI figyelmeztet: a hackerek AI-ágensekkel automatizálják a támadásokat"
description: "A riasztás az ARTEX nyílt forrású, AI-alapú behatolástesztelő eszközt nevezi meg, amelyet októbertől használnak támadásokban."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Munkaasztalok egy hackerkonferencia versenyterében"
coverCredit: "Fotó: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [ai-hírek, kiberbiztonság]
date: 2026-12-11 16:00
image: /articles/fbi-warns-ai-agents-automate-attacks/share-hu.jpg
---

Az FBI arra figyelmeztet, hogy bűnözői és államilag támogatott hackerek AI-ügynökökkel automatizálják a kibertámadásokat amerikai kormányzati szervek és magáncégek ellen. Az FBI internetes bűnözési panaszközpontja (IC3) december 5-én tette közzé a figyelmeztetést „Cyber Actors Use Super Intelligence to Automate Attacks Against US Government and Private Sector” címmel.

## Mit ír le az FBI

A figyelmeztetés egy korábbi, november 13-i FBI-anyagot frissít az ARTEX-ről, egy nyílt forráskódú, önálló behatolásteszt-keretrendszerről. Az FBI szerint az ARTEX csak egy példa egy szélesebb változásra. A támadók az AI-t úgynevezett ügynökalapú támadásokra fordították, amelyek minden szakaszt lefednek a célpont felderítésétől az adatlopásig.

Legalább 2026 októbere óta ilyen kampányok érnek szervezeteket világszerte, több kritikus infrastruktúra-ágazatban, köztük kormányzati és rendvédelmi szerveket. Az FBI tipikus jeleket is felsorol:

- nagyon gyors döntések és a sikertelen kérések gyors megismétlése
- az újonnan talált jelszavak és kulcsok azonnali használata
- apró konfigurációs hibák összefűzése teljes rendszergazdai irányítássá
- szolgáltatásfiókok, API-tokenek és más nem emberi identitások eltérítése
- e-mailekbe, számlákba vagy hibajegyekbe rejtett utasítások, amelyek a cég saját AI-eszközeit csapják be

A megfigyelt tevékenységek között van a bejelentkezési rendszerek pásztázása, a Microsoft felhős bejelentkezési folyamatainak tesztelése, szkriptelt bejelentkezési kísérletek és proxyszervereken át végzett jelszószórás. Az FBI ujjlenyomatokat is megad, például „artex” szót tartalmazó user agenteket, és hosszú IP-címlistát, amelyet szerinte blokkolás előtt ellenőrizni kell, mert a felhős címeket újra kiosztják.

## Mit tegyenek a szervezetek

Az FBI fő javaslatai:

- csökkenteni a támadási felületet az internetre nyitott rendszerek felmérésével és az adminisztrációs felületek zéró bizalmi hozzáférés mögé rejtésével
- megerősíteni az identitásokat a legkisebb jogosultság elvével és a szolgáltatásfiókok rendszeres átnézésével
- korlátozni az érzékeny API-k hívásainak gyakoriságát, és a szerveren ellenőrizni a jogosultságot
- automatizálni a megfékezést, például a hitelesítő adatok visszavonását, és utólag emberi átnézést végezni
- a tartós gépi hitelesítő adatokat rövid életű tokenekre cserélni
- megakadályozni, hogy a megbízhatatlan adatokat olvasó belső AI-eszközök emberi jóváhagyás nélkül fizessenek vagy rekordokat módosítsanak
- folyamatosan tesztelni, mert az alkalmi, emberi tempójú tesztek nem veszik észre a gépi sebességű támadásokat

Az áldozatoknak a helyi FBI-irodánál vagy az ic3.gov oldalon kell bejelenteniük az incidenseket, naplókkal és más bizonyítékokkal.

## Miért fontos

A figyelmeztetés azokat a beszámolókat követi, amelyek szerint Kínához köthető hackerek valószínűleg az ARTEX-szel törtek be a CIA és az FBI által használt hálózatokba. Egyértelmű jel, hogy az amerikai hatóságok már jelen idejű fenyegetésként kezelik az AI-vezérelt támadásokat, és a védekezőknek is gépi sebességgel kell reagálniuk.

Forrás: [FBI IC3](https://www.ic3.gov/PSA/2026/PSA261205), 2026. december 5.
