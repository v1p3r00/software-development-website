---
title: "Prieskum: 94 % IT lídrov považuje PostgreSQL za strategický, odchod od Oracle však brzdí nedostatok odborníkov"
description: "Censuswide sa pre Spinnaker Support pýtal 300 IT lídrov. 23 % uvádza ako prekážku chýbajúce know-how a 14 % kompatibilitu s aplikáciami pre Oracle."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Káble na zadnej strane servera"
coverCredit: "Foto: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-správy, databázy, postgresql, oracle]
date: 2026-12-19 07:15
image: /articles/oracle-to-postgresql-survey/share-sk.jpg
---

Veľké firmy čoraz vážnejšie zvažujú PostgreSQL ako alternatívu k databáze Oracle, migrácie však brzdí nedostatok interných odborníkov a problémy s kompatibilitou aplikácií. Vyplýva to z prieskumu, ktorý si objednala spoločnosť Spinnaker Support poskytujúca podporu tretej strany a ktorý realizovala výskumná firma Censuswide. Výsledky vyšli v polovici decembra 2026 a The Register o nich informoval 18. decembra.

## Koho sa pýtali

Censuswide oslovil 300 IT lídrov vo firmách s viac ako 1 000 zamestnancami, najmä v Severnej Amerike, regióne EMEA a v ázijsko-tichomorskej oblasti. Všetci respondenti používajú alebo hodnotia PostgreSQL alebo Oracle. Spinnaker Support predáva podporu a migračné služby pre obe databázy, čo treba mať pri čítaní výsledkov na pamäti.

## Silný záujem na papieri

Hlavné číslo hovorí, že 94 percent respondentov považuje PostgreSQL za strategicky dôležitý pre svoje databázové plány. Viac ako polovica, 55 percent, ho označuje za veľmi dôležitý v databázovej stratégii na najbližšie dva až tri roky.

U časti firiem sa záujem mení na plány. 30 percent aktívne plánuje zavedenie PostgreSQL a ďalších 17 percent ho skúma bez pevných plánov. Medzi tými, ktorí open source databázu už používajú alebo hodnotia, očakáva 72 percent, že bude obsluhovať aj kritické podnikové úlohy, a 39 percent na nej už dnes v produkcii prevádzkuje systémy kritické pre biznis.

Vyčnieva finančný sektor. Tam už 53 percent firiem, ktoré PostgreSQL používajú alebo hodnotia, naň spolieha pri systémoch kritických pre biznis.

## Čo stojí v ceste

Prekážky sú praktické, nejde o technické pochybnosti o samotnom PostgreSQL. Najčastejšou je nedostatok interných skúseností, ktorý 23 percent respondentov označilo za najväčšiu výzvu. 19 percent uvádza, že výkon alebo vysoká dostupnosť databázy ešte nie sú overené pre ich konkrétne úlohy. 14 percent vidí bariéru v kompatibilite s existujúcimi aplikáciami pre Oracle.

Martin Biggs, viceprezident a generálny manažér divízie PostgreSQL v Spinnaker Support, hovorí pre The Register, že zákazníci Oracle zvažujú PostgreSQL najmä pre zákazkové podnikové aplikácie a hlavným motívom je vyhnúť sa závislosti od dodávateľa. Upozorňuje aj na štrukturálny problém: mnohé z týchto systémov stále bežia lokálne alebo sa bez zmien presunuli na virtuálne stroje Amazon EC2. Prechod takých systémov na open source podľa neho nie je prirodzeným krokom, pretože sa ľahko nemapujú na spravované služby ako Amazon Aurora alebo spravované databázy Google.

Biggs dodáva, že podniky chcú mať kontrolu nad svojím IT a čoraz viac sledujú, kde sú ich údaje uložené, ako sa prevádzkujú a aké otázky suverenity s tým súvisia.

## Súvislosti

PostgreSQL sa za posledné desaťročie dostal do hlavného prúdu a ponúkajú ho alebo naň stavajú Microsoft, AWS, Google, Snowflake aj Databricks. Problém je podľa The Register v tom, že mnohé zákazkové podnikové systémy vznikli pre proprietárne databázy ako Oracle Database, IBM Db2 alebo Microsoft SQL Server. Výmena databázy preto často znamená aj úpravu aplikácie.

Záver The Register: PostgreSQL je v plánoch podnikov jednoznačne prítomný, presun zabehnutých aplikácií si však vyžiada viac než len dôveru v samotnú databázu.

## Čo to znamená pre vašu firmu

Pre firmy prevádzkujúce Oracle prieskum potvrdzuje, že prechod na PostgreSQL je dnes bežnou možnosťou, nie experimentom. Úzkym hrdlom sú ľudia a kód, nie databázový engine. Pred rozhodnutím sa oplatí zmapovať funkcie špecifické pre Oracle vo vlastných aplikáciách, odhadnúť rozsah prepisovania a overiť, či má tím alebo partner skúsenosti s prevádzkou PostgreSQL, najmä pri vysokej dostupnosti. Pre firmy v regulovaných odvetviach je signálom, že finančné inštitúcie vo vzorke už na PostgreSQL prevádzkujú kritické systémy. Úspory na licenciách sú obvyklým východiskom, rovnako silnými argumentmi sa však stávajú suverenita údajov a menšia závislosť od jedného dodávateľa.

Zdroj: [The Register](https://www.theregister.com/databases/2026/12/18/enterprises-eye-postgresql-escape-route-from-oracle/5317213), [tlačová správa Spinnaker Support](https://www.thailand-business-news.com/pr-news/new-survey-shows-94-of-it-leaders-call-postgresql-strategic-with-expertise-and-support-key-to-enterprise-scale)
