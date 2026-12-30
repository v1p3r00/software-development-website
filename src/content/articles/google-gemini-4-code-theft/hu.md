---
title: "Google: egy behatoló lemásolta két Gemini 4 modell kódját egy tesztkörnyezetből"
description: "A betörés december 24-én és 25-én történt, egy dolgozói azonosítót érintő hibán keresztül. A Google szerint nincs jele annak, hogy ügyféladathoz fértek volna."
cover: "/images/library/lib-co-google-hq/cover.webp"
coverAlt: "A Google központja a kaliforniai Mountain View-ban"
coverCredit: "Fotó: Asoundd / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Googleplex_HQ_(cropped).jpg"
tags: [it-hírek, ai, security]
date: 2026-12-30 07:49
image: /articles/google-gemini-4-code-theft/share-hu.jpg
---

Egy támadó 2026. december 24-én és 25-én betört a Google egyik felhős tesztkörnyezetébe, és lemásolta két AI-modell, a Gemini 4 Hydrogen és a Gemini 4 Carbon kódját. A Google december 29-én blogbejegyzésben ismertette az esetet, az anyacég, az Alphabet pedig az amerikai tőzsdefelügyeletnek is bejelentette.

A bejegyzést Heather Adkins, a biztonsági fejlesztésért felelős alelnök és Chris Betz, a Google Cloud információbiztonsági vezetője írta alá.

## Mit erősített meg a Google

A támadó egy olyan sebezhetőséget használt ki, amely egy dolgozó belépési azonosítóját érintette. Ennél többet a Google nem árult el a hibáról. A környezet el volt különítve, és a Gemini-modellek tesztelésére szolgált. A biztonsági csapat azóta letiltotta a támadó hozzáférését.

A cég szerint:

- nincs jele annak, hogy a modelleket módosították volna
- nincs jele belső ember közreműködésének
- nincs jele annak, hogy illetéktelenek ügyfelek, felhasználók vagy a tanítás adataihoz fértek volna
- semmi sem utal arra, hogy a támadó más modelleket is elért, a még ki nem adottakat is ideértve
- a termékek és a szolgáltatások rendben működnek

A Google a hatóságokkal együtt dolgozik a támadó azonosításán. Gyanúsítottat nem nevezett meg.

## Mi nem derült még ki

A Google csak kódról beszél. A Ynet a Financial Times cikkét összefoglalva azt írja, hogy a cég nem erősítette meg, megszerezte-e a támadó a modellek súlyait is. A súlyok azok a számok, amelyekben a modell a megtanult tudását tárolja. A kód azt írja le, hogyan épül fel és fut a modell, a képességei viszont a súlyokban vannak.

Ez fontos különbség. Egy, az esetet ismerő forrás a Financial Timesnak azt mondta, hogy a lopott kódból nehéz lenne újra létrehozni a modelleket. Egy korábbi magas rangú brit biztonsági vezető arra figyelmeztetett, hogy a súlyok birtokában el lehetne távolítani egy modell biztonsági korlátait.

## Az FBI és a lehetséges elkövetők

A Financial Times szerint az FBI vizsgálja az ügyet, és a Google maga jelentette be a betörést a hivatalnál. Az FBI ezt sem megerősíteni, sem cáfolni nem kívánta.

Cynthia Kaiser, az FBI kiberbűnözéssel foglalkozó részlegének korábbi vezető tisztviselője a lapnak azt mondta, hogy a kód legvalószínűbben Kínához vagy Oroszországhoz kerülhet. Ez szakértői vélemény. A támadó kilétéről semmilyen bizonyítékot nem hoztak nyilvánosságra.

## Nem egyedi eset

A Google azt írja, hogy nála és más AI-cégeknél is látott már kísérletet AI-modellek elérésére, lemásolására vagy úgynevezett desztillálására. Ez utóbbinál rengeteg kérdést tesznek fel egy modellnek, és a válaszokon egy olcsóbb másolatot tanítanak. A cég automatikus észleléssel, a fiókok gyors letiltásával és többrétegű védelemmel válaszol, a tapasztalatait pedig megosztja a partnereivel.

## Mit jelent ez a vállalkozásodnak

Ha a Geminit vagy a Google Cloudot használod, a Google közleménye alapján nincs teendőd. Ügyféladatokhoz való hozzáférésről nem tudni. Azért kövesd a cég értesítéseit, hátha ez változik.

A behatolás módjából érdemes tanulni, mert egyetlen dolgozói azonosító és egy tesztrendszer játszott benne szerepet. Három lépés bármekkora cégnek segít:

- **Kapcsold be az adathalászatnak ellenálló belépést.** Először a rendszergazdáknak adj belépőkulcsot (passkey) vagy hardveres biztonsági kulcsot, utána mindenki másnak.
- **Védd a tesztrendszert úgy, mint az éleset.** Ne tarts rajta éles kódot, ügyféladatot vagy állandó hozzáférési kulcsot ugyanolyan védelem nélkül.
- **Figyelj az ünnepekre.** Ez a betörés karácsonykor történt. Legyen, aki szabadnapokon is megkapja a riasztást, és tud is lépni.

Azt is érdemes összeírni, milyen hozzáférési kulcsokat hozott létre a csapatod, és törölni azokat, amelyeket már senki sem használ.

Forrás: [Google](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/), [Gizmodo](https://gizmodo.com/two-of-googles-most-powerful-ai-models-were-hacked-over-christmas-2000858369), [Ynet](https://www.ynetnews.com/business/article/b1xwl5wmxg)
