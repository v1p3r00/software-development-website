---
title: "AWS znovu spúšťa Amplify so spravovaným Postgresom, autentifikáciou a pevnými mesačnými plánmi"
description: "Amplify Gen 3 spája hosting, PostgreSQL, autentifikáciu a generované Data API do jedného plánu, s bezplatnou úrovňou a platenými plánmi od 20 dolárov mesačne."
cover: "/images/library/lib-ai-datacenter-2/cover.webp"
coverAlt: "Rady serverov v univerzitnom dátovom centre"
coverCredit: "Foto: Christopher Bowns / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Virginia_Tech_-_data_center.jpg"
tags: [it-správy, cloud, webový-vývoj, softvér]
date: 2026-12-09 07:32
---

Amazon Web Services znovu spustil Amplify, svoju službu na tvorbu a hosting webových aplikácií, ako jednu full-stack platformu. Novú verziu ohlásil v čase konferencie re:Invent a podrobne ju 7. decembra opísal portál InfoQ. Spája webhosting, spravovanú databázu PostgreSQL, autentifikáciu používateľov a Data API generované z databázy, všetko v rámci jedného mesačného plánu. Služba je všeobecne dostupná v deviatich regiónoch: USA východ (Severná Virgínia a Ohio), USA západ (Oregon), Európa (Írsko, Londýn a Štokholm) a Ázia a Tichomorie (Bombaj, Sydney a Tokio).

Podľa AWS existujúce aplikácie Amplify bežia ďalej bez zmeny kódu. Vývojárska príručka označuje novú verziu ako Amplify Gen 3. Opúšťa základ Gen 2 postavený na AppSync a DynamoDB a namiesto neho používa PostgreSQL, knižnicu Better Auth a PostgREST.

## Čo sa mení pre vývojárov

Netreba vyberať veľkosť inštancie. Backend sa pri nečinnosti uspí a prebudí sa v priebehu sekúnd. Zmeny schémy sa píšu ako SQL migrácie, ktoré sa commitujú spolu s aplikáciou, a oprávnenia sa definujú ako pravidlá zabezpečenia na úrovni riadkov priamo v PostgreSQL.

Vývojári nie sú viazaní na generované API. Nástroje psql, Drizzle a Prisma sa môžu pripojiť k databáze priamo, dajú sa zapnúť rozšírenia pgvector a PostGIS a dáta sa dajú exportovať jedným príkazom. AWS CLI dostalo novú skupinu príkazov `amplifygen3`. Amplify rozpozná viac než 15 frameworkov a ponúka adaptéry na vykresľovanie na strane servera pre Next.js, Nuxt, Astro a SvelteKit. Každá aplikácia má od prvého dňa náhľadové aj produkčné prostredie.

Každá vetva v Gite dostane vlastný backend, databázu, používateľov a kľúče a migrácie sa spustia pred nasadením novej verzie. Tímy sa môžu vrátiť k ľubovoľnému z posledných 50 nasadení bez opätovného zostavenia. Lokálny backend beží v Dockeri alebo vo Finch s rovnakými migráciami a nastaveniami autentifikácie ako v cloude.

AWS pridal aj schopnosť Amplify do svojho Agent Toolkitu, takže aplikácie môžu nasadzovať aj AI agenti na programovanie. Podľa InfoQ sa agent musí opýtať pred produkčným nasadením, mazaním aplikácií alebo backendov, vypnutím riadenia prístupu či úpravou produkčných používateľov.

## Ceny a kritika

Plán Basic je zadarmo a pokrýva 25 aplikácií a dva backendy. Pro stojí 20 dolárov mesačne a Pro Plus 45 dolárov, plán Enterprise je uvedený ako pripravovaný. Platené plány obsahujú limity na výpočtový výkon, kapacitu backendu a úložisko databázy, plus 7 alebo 14 dní obnovy k určitému času. Účtovanie nad rámec limitov je predvolene vypnuté, nič sa neúčtuje za používateľa a služby ako S3 či Bedrock sa platia zvlášť.

Reakcie sú zmiešané. Vývojár Damien Gallagher na portáli DEV označil službu za „čistý, rozumný balík“, upozornil však, že po dosiahnutí limitov plánu sa zdroje predvolene pozastavia. Backend, ktorý vyčerpá výpočtový limit, tak zostane mimo prevádzky, kým ho niekto ručne neobnoví. Podľa Gallaghera sú SDK aj postup nasadenia špecifické pre Amplify, chýba zdokumentovaná cesta migrácie z Gen 1 alebo Gen 2 a uvedené certifikácie zhody sa týkajú zatiaľ nevydaného plánu Enterprise.

V diskusii r/aws na Reddite zaznel názor, že AWS mieri na zákazníkov Supabase. Iný príspevok kritizoval funkcie viazané na plány. Tím Amplify v diskusii odpovedal, že pripravovaný plán Enterprise bude účtovaný podľa využitia a že pre Amplify Hosting ani aplikácie Gen 2 neexistuje harmonogram ukončenia.

## Čo to znamená pre vašu firmu

Malé tímy a agentúry, ktoré stavajú webové aplikácie na AWS, dostávajú jednoduchší balík v štýle Supabase s predvídateľnými mesačnými nákladmi. Cenou je väzba na vlastné SDK a konfiguráciu Amplify a predvolené pozastavenie po dosiahnutí limitu môže vyradiť produkčnú aplikáciu, ak nikto nesleduje spotrebu. Tímy na Gen 2 by mali s prechodom počkať na zdokumentovanú cestu migrácie.

Zdroj: [InfoQ](https://www.infoq.com/news/2026/12/aws-amplify-relaunch-postgres/), [AWS News Blog](https://aws.amazon.com/blogs/aws/aws-builds-new-paths-from-idea-to-app-for-developers/), [DEV Community](https://dev.to/damogallagher/aws-amplify-reintroduced-hosting-postgres-and-auth-on-one-plan-49f9)
