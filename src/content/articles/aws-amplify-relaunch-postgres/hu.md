---
title: "Megújult az AWS Amplify: menedzselt Postgres, hitelesítés és fix havidíjas csomagok"
description: "Az Amplify Gen 3 egy csomagban adja a hosztingot, a PostgreSQL-t, a hitelesítést és a generált Data API-t, ingyenes szinttel és havi 20 dolláros fizetős csomaggal."
cover: "/images/library/lib-ai-datacenter-2/cover.webp"
coverAlt: "Szerversorok egy egyetemi adatközpontban"
coverCredit: "Fotó: Christopher Bowns / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Virginia_Tech_-_data_center.jpg"
tags: [it-hírek, felhő, webfejlesztés, szoftver]
date: 2026-12-09 07:32
---

Az Amazon Web Services újraindította az Amplifyt, a webalkalmazások építésére és hosztolására szolgáló szolgáltatását, és egyetlen full-stack platformmá alakította. A re:Invent környékén bejelentett, az InfoQ által december 7-én részletesen bemutatott új változat egy havi csomagban adja a webhosztingot, a menedzselt PostgreSQL-adatbázist, a felhasználói hitelesítést és az adatbázisból generált Data API-t. A szolgáltatás kilenc régióban érhető el általánosan: az USA keleti (Észak-Virginia és Ohio) és nyugati (Oregon) régiójában, Európában (Írország, London, Stockholm), valamint Ázsiában és a csendes-óceáni térségben (Mumbai, Sydney, Tokió).

Az AWS szerint a meglévő Amplify-alkalmazások kódmódosítás nélkül futnak tovább. A fejlesztői dokumentáció Amplify Gen 3 néven hivatkozik az új változatra. Ez elhagyja a Gen 2 alapját adó AppSyncet és DynamoDB-t, helyettük PostgreSQL-t, a Better Auth könyvtárat és PostgREST-et használ.

## Mi változik a fejlesztőknek

Nem kell példányméretet választani. A backend tétlenül alvó állapotba kerül, és másodpercek alatt felébred. A sémamódosításokat SQL-migrációkként kell megírni és az alkalmazással együtt commitolni, a jogosultságokat pedig sorszintű biztonsági szabályok (row-level security) írják le a PostgreSQL-en belül.

A fejlesztők nincsenek a generált API-hoz kötve. A psql, a Drizzle és a Prisma közvetlenül is csatlakozhat az adatbázishoz, bekapcsolható a pgvector és a PostGIS bővítmény, és egy paranccsal ki is menthetők az adatok. Az AWS CLI új `amplifygen3` parancscsoportot kapott. Az Amplify több mint 15 keretrendszert ismer fel, és szerveroldali renderelési adaptert ad a Next.js, a Nuxt, az Astro és a SvelteKit mellé. Minden alkalmazás az első naptól kap előnézeti és éles környezetet.

Minden Git-ág saját backendet, adatbázist, felhasználókat és kulcsokat kap, a migrációk pedig az új verzió élesítése előtt lefutnak. Az utolsó 50 telepítés bármelyikére vissza lehet állni újrafordítás nélkül. A helyi backend Dockerben vagy Finchben fut, ugyanazokkal a migrációkkal és hitelesítési beállításokkal, mint a felhőben.

Az AWS az Agent Toolkitbe is felvett egy Amplify-képességet, így AI-kódolóágensek is telepíthetnek alkalmazásokat. Az InfoQ szerint ilyenkor az ágensnek rá kell kérdeznie az éles telepítés, az alkalmazások vagy backendek törlése, a hozzáférés-szabályozás kikapcsolása és az éles felhasználók módosítása előtt.

## Árak és kritikák

Az ingyenes Basic csomag 25 alkalmazást és két backendet fed le. A Pro havi 20, a Pro Plus havi 45 dollárba kerül, az Enterprise csomag pedig „hamarosan” érkezik. A fizetős csomagok számítási, backendkapacitás- és tárhelykeretet tartalmaznak, valamint 7 vagy 14 napos időpontra visszaállítást. A keret feletti számlázás alapból ki van kapcsolva, felhasználónkénti díj nincs, az S3-at és a Bedrockot pedig külön számlázzák.

A fogadtatás vegyes. Damien Gallagher fejlesztő a DEV oldalon „tiszta, ésszerű csomagnak” nevezte, de felhívta a figyelmet arra, hogy alapértelmezés szerint a csomag korlátjának elérésekor az erőforrások leállnak, így a számítási keretét kimerítő backend addig nem működik, amíg valaki kézzel újra nem indítja. Szerinte az SDK és a telepítési folyamat Amplify-specifikus, a Gen 1-ről vagy Gen 2-ről nincs dokumentált átállási út, a felsorolt megfelelőségi tanúsítványok pedig a még meg sem jelent Enterprise csomagra vonatkoznak.

A Reddit r/aws fórumán egy felhasználó úgy látta, hogy az AWS a Supabase piacára lő. Más a csomagokhoz kötött funkciókat kifogásolta. Az Amplify csapatának egyik tagja azt válaszolta, hogy a készülő Enterprise csomag használatalapú lesz, és az Amplify Hosting vagy a Gen 2 alkalmazások kivezetésére nincs ütemterv.

## Mit jelent ez a vállalkozásodnak

Az AWS-en webalkalmazást építő kis csapatok és ügynökségek egyszerűbb, a Supabase-hez hasonló csomagot kapnak kiszámítható havi költséggel. Cserébe az Amplify saját SDK-jához és konfigurációjához kötődnek, az alapértelmezett leállás a keret elérésekor pedig éles alkalmazást is elérhetetlenné tehet, ha senki nem figyeli a felhasználást. A Gen 2-t használó csapatoknak érdemes megvárniuk a dokumentált átállási utat.

Forrás: [InfoQ](https://www.infoq.com/news/2026/12/aws-amplify-relaunch-postgres/), [AWS News Blog](https://aws.amazon.com/blogs/aws/aws-builds-new-paths-from-idea-to-app-for-developers/), [DEV Community](https://dev.to/damogallagher/aws-amplify-reintroduced-hosting-postgres-and-auth-on-one-plan-49f9)
