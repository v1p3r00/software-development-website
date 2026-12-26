---
title: "Betörtek a ScyllaDB Cloudba, 11 ügyfél és a cég forráskódja érintett"
description: "A támadó december 16. és 19. között egy buildeszköz ismeretlen hibáján át jutott be, és a kizárása után visszatért. Az ügyfeleknek jelszót kell cserélniük."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Folyosó szerverszekrények között egy adatközpontban"
coverCredit: "Fotó: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-hírek, security, databases]
date: 2026-12-26 07:24
image: /articles/scylladb-cloud-breach/share-hu.jpg
---

Egy támadó betört a ScyllaDB adatbázis-fejlesztő cég felhőszolgáltatásába, és elolvasta egyes ügyfelek adatait. A cég szerint tizenegy ügyfél érintett. A támadás december 16. és 19. között zajlott, a behatoló privát forráskódot is lemásolt, írta december 24-én a SecurityWeek.

A ScyllaDB olyan adatbázist készít, amelyet nagy adatmennyiséget kezelő alkalmazások használnak. A betörés a ScyllaDB Cloudot érinti, vagyis azt a változatot, amelyet a cég üzemeltet az ügyfeleinek. A ScyllaDB szerint magának az adatbázisszoftvernek a kiadásaihoz nem nyúltak hozzá.

## Hogyan jutott be a támadó

A támadó először a ScyllaDB külső szolgáltatásaiba, köztük az ügyfélkezelő és a támogatási rendszerbe próbált belépni, sikertelenül. Ezután egy addig ismeretlen hibát használt ki a szoftverbuildeket figyelő belső eszközben, amely az internet felől is elérhető volt.

Innen megszerezte a Jenkins rendszergazdai kulcsát. Ez a rendszer automatizálja a cég buildjeit, és más rendszerek jelszavait és kulcsait is tárolta. A támadó mindet elvitte. Az esetet vizsgáló NebuSec biztonsági cég szerint 17 órán belül eljutott a felhőnek abba a részébe, amely az ügyfelek adatbázisait vezérli.

Az ügyfelek adatbázisai csak engedélyezett címekről fogadnak kapcsolatot. A támadó felvette a listákra a saját szervereit, majd egyes adatbázisokból adatokat olvasott ki.

## Visszatért

A ScyllaDB december 18-án fedezte fel a behatolást, amikor váratlan tűzfalszabályokat vett észre egy ügyfél felhőfiókjában. Letiltotta a támadó címeit és azokat az ellopott hozzáféréseket, amelyekről tudott.

December 19-én a támadó visszajött. Az ellopott Jenkins-hozzáférések egy részét nem vonták vissza, így azok továbbra is működtek. Ekkor második zárolási kör következett, amely már a cég GitHub-tárolóira és az ügyfelek Amazon-fiókjaihoz vezető hozzáférésre is kiterjedt.

December 20-án a cég üzembe helyezte a buildeszköz javított változatát, amely már nem érhető el az internetről. A NebuSec azt közölte, hogy nem talált hátrahagyott rejtett hozzáférést a Jenkins-szerveren. Azt is megerősítette, hogy a támadó által létrehozott plusz felhőfelhasználót letiltották.

## Mihez fért hozzá

A NebuSec forráskódot, ügyféljelszavakat és más titkos adatokat, éles rendszerek kulcsait, a felhőinfrastruktúra konfigurációs fájljait és az ügyfelek üzleti adatait sorolja fel. A ScyllaDB szerint kevés adatbázisból másoltak ki adatot, és nincs jele annak, hogy ügyféladatot módosítottak volna.

A cikk nem nevezi meg a támadót és az érintett ügyfeleket, és az elvitt adat pontos mennyiségét sem közli.

## Mit tegyenek az ügyfelek

A ScyllaDB ezt javasolja a felhőszolgáltatás használóinak:

- cseréljék le az összes adatbázis jelszavát és kulcsát
- nézzék át, hogyan használták ezeket a hozzáféréseket december 16. óta
- töröljék az ismeretlen címeket az engedélyezett kapcsolatok listájáról
- töröljenek minden olyan felhasználót, szerepkört és jogosultságot, amelyet nem ők hoztak létre

## Mit jelent ez a vállalkozásodnak

Két részlet akkor is hasznos, ha sosem használtál ScyllaDB-t. Az egyik, hogy a bejárat egy belső segédeszköz volt. A megfigyelőoldalak, tesztszerverek és buildrendszerek gyakran kevesebb figyelmet kapnak, mint a fő weboldal, pedig náluk vannak a kulcsok minden máshoz. Ezeket nem szabad az internet felé nyitva hagyni.

A másik a támadó visszatérése. Betörés után nem elég a saját rendszeredből törölni egy jelszót, annál a szolgáltatónál is érvényteleníteni kell, amely kiadta. Vezess listát arról, hol tárolod a kulcsaidat, és melyik mit nyit, hogy szükség esetén egyszerre tudd mindet visszavonni.

Forrás: [SecurityWeek](https://www.securityweek.com/scylladb-cloud-breach-exposes-customer-data-and-source-code/)
