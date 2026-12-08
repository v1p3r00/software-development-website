---
title: "Rosszul beállított Supabase-alkalmazások teszik közzé a felhasználók adatait"
description: "A szivárgó alkalmazások jó része AI-kódolóeszközökkel készült, és hozzáférési szabályok nélkül került élesbe."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-hírek, biztonság, adatszivárgás, fejlesztés]
date: 2026-09-25 20:45
---

Több ezer, a Supabase-re épülő alkalmazás teszi elérhetővé a nyílt weben a személyes adatokat az UpGuard biztonsági cég kutatása szerint. A Supabase népszerű háttérplatform a fejlesztők és az MI-alapú kódolóeszközök körében. A kutatók 16 326 olyan Supabase adatbázist találtak, amelyek táblái olvashatók. A TechCrunch 2026. szeptember 25-én számolt be az eredményekről.

## Mi került nyilvánosságra

Az UpGuard szeptember 23-i jelentése szerint az érintett adatbázisok 55,8 százaléka tartalmaz valamilyen személyes adatot. Nevek a 42,8, e-mail címek a 38,8, telefonszámok a 25,8 százalékukban szerepeltek. Hitelesítő adatok a 9,7, jelszavak vagy PIN-kódok a 8,2 százalékban voltak. A TechCrunch lakcímeket és hitelesítési tokeneket is említ.

A példák széles skálán mozognak. Köztük van egy indiai felnőtt streamingoldal szexmunkásokkal folytatott privát beszélgetései, egy amerikai parkolószolgálat több ezer rendszáma, egy bevándorlási és költözési szolgáltatás felhasználóinak elérhetőségei, egy afrikai kormány franciaországi konzulátusának adatbázisa, valamint egy virtuális SIM-farm adatbázisa, amelyet egyszer használatos kódok elfogására, jellemzően csalásokhoz használtak.

## Hogyan történik

Az UpGuard mintegy 300 ezer olyan domaint azonosított, amelyen a Supabase nyomai látszottak, és megnézte, olvasható-e egy users tábla. A jelentés több okot nevez meg. A Row Level Security, a Supabase funkciója, amely korlátozza, hogy egy felhasználó mely sorokat láthat, alapértelmezés szerint nem volt bekapcsolva az API-n keresztül létrehozott tábláknál, pedig a kódoló ügynökök általában így hozzák létre őket. A Supabase csak a Table Editorban készült tábláknál kapcsolta be alapból. Más esetekben léteztek szabályok, de nem korlátozták megfelelően a hozzáférést, vagy a kliensoldali kódban lévő nyilvános kulcsokat titkosként kezelték.

Az UpGuard a jelenséget az MI-vel segített úgynevezett vibe codinghoz köti. A Supabase az MI-alapú kódoló ügynökök kedvelt háttérrendszere, és sokan, akik így építenek alkalmazást, kevés mérnöki tapasztalattal rendelkeznek, és nem tudják, hogy további beállítás kell.

## A Supabase válasza

Bil Harmer, a Supabase információbiztonsági vezetője a TechCrunchnak azt mondta, hogy a cég nem látta a kutatást, és a projektek alapértelmezés szerint biztonságosak. Harmer szerint a biztonság közös felelősség: a Supabase biztonságos alapbeállításokat és eszközöket ad, az ügyfelek pedig maguk döntik el, hogyan konfigurálják projektjeiket. A Supabase értesíti az ügyfeleket, ha problémát talál.

## Miért fontos

A minta a nyilvánosan elérhető felhőtárolók és adatbázisok korábbi hullámaira emlékeztet, amelyek csak akkor szűntek meg, amikor a szolgáltatók megváltoztatták az alapbeállításokat. Az UpGuard szerint itt is hasonló változás kell. Aki Supabase-en futtat alkalmazást, ellenőrizze, hogy minden táblán be van-e kapcsolva a Row Level Security, és hogy a kliensoldali kódban csak a nyilvános kulcs szerepel-e.

Erről írt még: [UpGuard](https://www.upguard.com/labs/research/everything-everywhere-systemic-data-exposure-in-supabase-apps)

Forrás: [TechCrunch](https://techcrunch.com/2026/09/25/some-supabase-customers-are-publicly-exposing-reams-of-peoples-data-to-the-web/), 2026. szeptember 25.
