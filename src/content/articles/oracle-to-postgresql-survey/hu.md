---
title: "Felmérés: az IT-vezetők 94 százaléka stratégiainak tartja a PostgreSQL-t, de a szakemberhiány lassítja az Oracle-ről való átállást"
description: "A Censuswide 300 IT-vezetőt kérdezett a Spinnaker Support megbízásából. 23 százalék a hiányzó szakértelmet, 14 százalék az Oracle-kompatibilitást nevezi akadálynak."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Kábelek egy szerver hátoldalán"
coverCredit: "Fotó: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-hírek, adatbázisok, postgresql, oracle]
date: 2026-12-19 07:15
image: /articles/oracle-to-postgresql-survey/share-hu.jpg
---

A nagyvállalatok egyre komolyabb alternatívaként tekintenek a PostgreSQL-re az Oracle Database helyett, a migrációt azonban visszafogja a belső szakértelem hiánya és az alkalmazások kompatibilitási gondjai. Ez derül ki abból a felmérésből, amelyet a harmadik feles támogatást nyújtó Spinnaker Support rendelt meg, a Censuswide kutatócég készített, és 2026 decemberének közepén tettek közzé. A The Register december 18-án írt róla.

## Kiket kérdeztek

A Censuswide 300, ezer főnél többet foglalkoztató cégnél dolgozó IT-vezetőt kérdezett meg, főként Észak-Amerikában, az EMEA-régióban és Ázsia csendes-óceáni térségében. Valamennyien használják vagy vizsgálják a PostgreSQL-t vagy az Oracle-t. A Spinnaker Support mindkét adatbázishoz árul támogatási és migrációs szolgáltatást, ezt érdemes szem előtt tartani az eredmények olvasásakor.

## Erős érdeklődés papíron

A fő adat szerint a válaszadók 94 százaléka stratégiailag fontosnak tartja a PostgreSQL-t az adatbázis-terveiben. Több mint a felük, 55 százalék, nagyon fontosnak nevezi a következő két-három év adatbázis-ütemtervében.

Egyeseknél az érdeklődés már tervvé vált. 30 százalék aktívan tervezi a PostgreSQL bevezetését, további 17 százalék vizsgálja, de még nincs konkrét terve. Azok között, akik már használják vagy értékelik a nyílt forráskódú adatbázist, 72 százalék arra számít, hogy üzletileg kritikus terheléseket is kiszolgál majd, és 39 százalék már most éles üzemben futtat rajta üzletkritikus rendszereket.

A pénzügyi szektor kiemelkedik. Itt a PostgreSQL-t használók vagy vizsgálók 53 százaléka már üzletkritikus rendszereket bíz rá.

## Mi áll az útban

Az akadályok gyakorlatiak, nem a PostgreSQL-lel szembeni technikai kételyek. A leggyakoribb a belső szakértelem hiánya, ezt a válaszadók 23 százaléka nevezte a legnagyobb kihívásnak. 19 százalék szerint az adatbázis teljesítménye vagy magas rendelkezésre állása még nem bizonyított a saját terheléseiknél. 14 százalék a meglévő Oracle-alkalmazásokkal való kompatibilitást tartja gátnak.

Martin Biggs, a Spinnaker Support PostgreSQL-üzletágának alelnöke és vezérigazgatója a The Registernek elmondta: az Oracle ügyfelei főként egyedi vállalati alkalmazásoknál nézik a PostgreSQL-t, és fő céljuk a beszállítói függés elkerülése. Egy szerkezeti problémára is rámutatott: sok ilyen rendszer még helyben fut, vagy változtatás nélkül költözött át az Amazon EC2 virtuális gépeire. Biggs szerint ezek átvitele nyílt forráskódra nem magától értetődő lépés, mert nem illeszkednek könnyen az olyan menedzselt szolgáltatásokhoz, mint az Amazon Aurora vagy a Google menedzselt adatbázisai.

Biggs hozzátette, hogy a vállalatok kontrollt akarnak az informatikájuk felett, és egyre jobban figyelnek arra, hol vannak az adataik, hogyan üzemeltetik őket, és milyen szuverenitási kérdések merülnek fel.

## Háttér

A PostgreSQL az elmúlt évtizedben a fősodorba került, a Microsoft, az AWS, a Google, a Snowflake és a Databricks is kínálja vagy épít rá. A nehézség a The Register szerint az, hogy sok egyedi üzleti rendszert olyan zárt adatbázisokra írtak, mint az Oracle Database, az IBM Db2 vagy a Microsoft SQL Server. Az adatbázis cseréje így gyakran az alkalmazás átalakítását is jelenti.

A lap következtetése: a PostgreSQL egyértelműen ott van a vállalati ütemtervekben, de a bejáratott alkalmazások átköltöztetéséhez több kell, mint az adatbázisba vetett bizalom.

## Mit jelent ez a vállalkozásodnak

Az Oracle-t futtató cégek számára a felmérés megerősíti, hogy a PostgreSQL-re váltás ma már bevett lehetőség, nem kísérlet. A szűk keresztmetszet az ember és a kód, nem az adatbázismotor. Döntés előtt érdemes felmérni az alkalmazásokban használt Oracle-specifikus funkciókat, megbecsülni az átírás munkáját, és ellenőrizni, hogy a csapatnak vagy egy partnernek van-e tapasztalata a PostgreSQL üzemeltetésében, különösen a magas rendelkezésre állás terén. A szabályozott ágazatokban működő cégek számára jelzésértékű, hogy a mintában szereplő pénzügyi cégek már kritikus rendszereket futtatnak PostgreSQL-en. A licencmegtakarítás a szokásos kiindulópont, de az adatszuverenitás és az egyetlen beszállítótól való kisebb függés ugyanilyen erős érvvé válik.

Forrás: [The Register](https://www.theregister.com/databases/2026/12/18/enterprises-eye-postgresql-escape-route-from-oracle/5317213), [Spinnaker Support sajtóközlemény](https://www.thailand-business-news.com/pr-news/new-survey-shows-94-of-it-leaders-call-postgresql-strategic-with-expertise-and-support-key-to-enterprise-scale)
