---
title: "Hardverhiány miatt költöztette 300 terabájtos adatbázisát az Azure-ba a Docusign"
description: "A Docusign mérnöke szerint a hónapokig tartó szerverbeszerzés és az egy évre előre leadandó kapacitástervek miatt került az eSignature adatbázisa a felhőbe."
cover: "/images/library/lib-ai-datacenter-2/cover.webp"
coverAlt: "Szerversorok egy egyetemi adatközpontban"
coverCredit: "Fotó: Christopher Bowns / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Virginia_Tech_-_data_center.jpg"
tags: [it-hírek, felhő, hardverhiány]
date: 2026-12-08 07:37
---

A Docusign a saját adatközpontjaiból a Microsoft Azure-ba költöztette az eSignature szolgáltatása mögötti, több mint 300 terabájtosra nőtt központi adatbázist, részben azért, mert nem jutott elég gyorsan szerverekhez a helyben történő bővítéshez. A részletek Josh Meier, a Docusign vezető mérnökének (Senior Principal Engineer) blogsorozatából származnak, a Tom's Hardware 2026. december 7-én a The Registerre hivatkozva írt róla.

Meier a sorozat első részében így fogalmazott: „Az eSignature adatbázisunk öt telephelyen több mint 300 terabájtosra nőtt, és a hardver bővítése már nem segített.”

## Az adatbázis, amely nem skálázódott tovább

A Docusign eSignature középpontjában a DSDB nevű Microsoft SQL Server adatbázis állt. Meier szerint a korlátot maga az adatbázismotor jelentette, nem a tárhely, a processzor vagy a memória. A Tom's Hardware összefoglalása szerint a több processzormag csak rontott a helyzeten.

A mérnökcsapat úgy döntött, hogy szétbontja a DSDB-t, és a legnagyobb forgalmú adatokat sok kisebb adatbázisra osztja szét. Ezt sharding néven ismeri a szakma. Egyes adatkörök, például a blobok metaadatai és a sablonok, saját adatbázisba kerültek. Az aláírásra küldött dokumentumok alapegységét, az úgynevezett envelope-okat egy új adatbázis-csoportra, az EVDB-re osztották szét, és minden envelope azonosítója tartalmazza annak a shardnak a számát, amelyen tárolják.

## Miért a hardver döntött

A shardinghoz folyamatosan új szerverek kellenek. Minden shard önálló adatbázis a saját gépén, és egy új shard egy céges adatközpontban rackhelyet, áramot, hálózatot és új hardvert jelent.

Meier szerint a helyi hardver beszerzési ideje hónapokban volt mérhető, a kapacitásterveket pedig nagyjából egy évvel előre kellett véglegesíteni. A Tom's Hardware hozzáteszi, hogy a piaci helyzet miatt ezek a határidők hosszabbak és kiszámíthatatlanabbak lettek, ezért a Docusign elvetette a saját szerverei bővítésének tervét.

Meier szavaival: „A saját adatközpontjainkban egy új shard egy beszerzési megrendelés.” Az Azure-ban viszont a Tom's Hardware idézete szerint egy új shard elindítása egyszerűen egy telepítés, így a kapacitás a valós terheléshez igazodhat, nem egy évvel korábbi előrejelzéshez.

## Az adatok helye is számított

A költözés abban is segít, hogy a cég teljesíteni tudja az ügyfelek igényét, hogy adataik meghatározott országban maradjanak. Meier szerint „a felhőrégiókkal az országon belüli jelenlét hónapok alatt megoldható, nem évek alatt”.

A blog szerint az öt telephelyet több hónap alatt költöztették át, és minden átállásnál 15 percnél rövidebb tervezett kiesés volt a cél. A pontos költözési dátumokat a Docusign ebben a bejegyzésben nem közölte.

## A szűkös piac jele

A Docusign döntése nehéz időszakban születik mindazoknak, akik szervert vásárolnak. A Tom's Hardware szerint a memóriaárak a hírek szerint 12 hónap alatt 500 százalékkal emelkedtek, az MI-szervergyártók pedig akár 45 százalékkal emeltek árat, mivel az MI-adatközpontok kereslete felszívja az alkatrészeket.

Az ára az egyetlen felhőszolgáltatótól való függés. A Tom's Hardware rámutat, hogy az Azure kiesései egyszerre sok ügyfelet érinthetnek, és ez mostantól a Docusignra is igaz.

## Mit jelent ez a vállalkozásodnak

Ha egy Docusign méretű cég sem jut időben szerverekhez, a hardvercserét tervező kisebb cégeknek is számolniuk kell ugyanezzel.

- Érdemes már most utánanézni a szerverek, a memória és a tárolók szállítási idejének és árának, mielőtt a jövő évi költségvetés véglegessé válik.
- Kiszámíthatatlanul növekvő terheléseknél hasonlítsd össze a felhős kapacitás költségét azzal, mennyibe kerül egy évvel előre hardvert venni, a rossz becslés kockázatával együtt.
- Hardverbővítés előtt nézd meg az adatbázis felépítését. A Docusign tapasztalata szerint a nagyobb gép nem old meg egy olyan problémát, ahol az adatbázismotor érte el a határait.
- Készülj fel a felhőszolgáltató kieséseire mentésekkel, több régiós felállással vagy dokumentált tartalékmegoldással.
- Használd a felhőrégiókat az adattárolási helyre vonatkozó előírások teljesítésére, ha az ügyfelek országon belüli feldolgozást kérnek.

Forrás: [Tom's Hardware](https://www.tomshardware.com/tech-industry/data-centers/docusign-forced-to-move-300-tb-of-data-to-the-cloud-due-to-hardware-shortages-contracting-data-moved-to-azure-as-server-demand-squeezes-enterprise), [Docusign blog](https://www.docusign.com/blog/how-we-migrated-esign-to-microsoft-azure-part-1)
